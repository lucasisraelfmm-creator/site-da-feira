// ============================================
// REDOX QUEST - EXPERIMENTO: PILHA DE DANIELL
// A pessoa monta a pilha arrastando os materiais:
//   1. uma solução em cada béquer (ZnSO₄ e CuSO₄)
//   2. cada placa na solução do próprio íon (Zn → ZnSO₄, Cu → CuSO₄)
//   3. a ponte salina ligando as duas soluções
// Se errar, aparece "Errado!" com o motivo e o botão "Fazer de novo".
// Se acertar, a lâmpada acende.
// ============================================

(function () {
    const $ = (id) => document.getElementById(id);

    const cena = $("cena");
    const bancada = $("bancada");
    const dica = $("dica");
    const leituraVolt = $("leituraVolt");
    const itens = [...document.querySelectorAll(".lab-item")];
    const telaErro = $("telaErro");
    const erroTexto = $("erroTexto");
    const explicacao = $("explicacao");
    const instrucao = $("instrucao");
    const botaoRetirar = $("botaoRetirar");
    const tentativaEl = $("tentativa");
    const trilhaEletrons = $("trilhaEletrons");
    const trilhaPonte = $("trilhaPonte");
    const grupoEletrons = $("grupoEletrons");
    const grupoIons = $("grupoIons");

    const SVG = "http://www.w3.org/2000/svg";
    const semAnimacao = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const NOMES = {
        solZn: "a solução de ZnSO₄",
        solCu: "a solução de CuSO₄",
        placaZn: "a placa de zinco",
        placaCu: "a placa de cobre",
        ponte: "a ponte salina"
    };

    let estado;
    let tentativa = 1;
    let concluiu = false;
    let selecionado = null;   // item escolhido com um toque (modo celular)

    function estadoInicial() {
        return {
            esq: { sol: null, placa: null },   // sol: "Zn" | "Cu"; placa: "Zn" | "Cu"
            dir: { sol: null, placa: null },
            ponte: false,
            acesa: false,
            bloqueado: false
        };
    }

    // ---------- Desenhar o estado na tela ----------
    function desenhar() {
        for (const lado of ["esq", "dir"]) {
            const L = lado === "esq" ? "Esq" : "Dir";
            const b = estado[lado];

            const sol = $("sol" + L);
            sol.classList.toggle("cheia", !!b.sol);
            sol.classList.toggle("sol-zn", b.sol === "Zn");
            sol.classList.toggle("sol-cu", b.sol === "Cu");
            $("rotulo" + L).textContent = b.sol ? (b.sol === "Zn" ? "ZnSO₄" : "CuSO₄") : "";

            const placa = $("placa" + L);
            placa.classList.toggle("colocada", !!b.placa);
            placa.classList.toggle("placa-zn", b.placa === "Zn");
            placa.classList.toggle("placa-cu", b.placa === "Cu");
            placa.querySelector("text").textContent = b.placa || "";
        }

        $("ponte").classList.toggle("colocada", estado.ponte);

        // Materiais já usados somem da bandeja
        const usados = new Set();
        for (const lado of ["esq", "dir"]) {
            if (estado[lado].sol) usados.add("sol" + estado[lado].sol);
            if (estado[lado].placa) usados.add("placa" + estado[lado].placa);
        }
        if (estado.ponte) usados.add("ponte");
        itens.forEach((el) => {
            const usado = usados.has(el.dataset.item);
            el.disabled = usado || estado.bloqueado;
            el.classList.toggle("usado", usado);
            el.classList.toggle("selecionado", el.dataset.item === selecionado);
        });

        // Sem materiais na bandeja, ela some
        document.querySelector(".lab-materiais").hidden = usados.size === itens.length;

        // Passo a passo
        const solOk = estado.esq.sol && estado.dir.sol;
        const placaOk = ["esq", "dir"].every((l) => estado[l].placa && estado[l].placa === estado[l].sol);
        $("passoSol").classList.toggle("feito", !!solOk);
        $("passoPlaca").classList.toggle("feito", placaOk);
        $("passoPonte").classList.toggle("feito", estado.ponte && !!solOk && !estado.bloqueado);
        $("passoLampada").classList.toggle("feito", estado.acesa);

        bancada.classList.toggle("acesa", estado.acesa);
        bancada.classList.toggle("tem-selecao", !!selecionado);
        explicacao.hidden = !estado.acesa;
        instrucao.hidden = estado.acesa;
        botaoRetirar.hidden = !estado.acesa;
        tentativaEl.textContent = "Tentativa " + tentativa;
    }

    // ---------- Regras do experimento ----------
    function ladoTexto(lado) {
        return lado === "esq" ? "da esquerda" : "da direita";
    }

    function aplicar(item, alvo) {
        if (estado.bloqueado || !alvo) return;
        selecionado = null;

        // Ponte salina: pode soltar em qualquer lugar da bancada
        if (item === "ponte") {
            estado.ponte = true;
            if (!estado.esq.sol || !estado.dir.sol) {
                return errar("A ponte salina precisa ficar com as duas pontas mergulhadas em solução. Você colocou a ponte antes de encher os dois béqueres, então ela não liga as soluções.");
            }
            return conferir();
        }

        if (alvo === "ponte") return;   // líquidos e placas vão num béquer
        const b = estado[alvo];

        if (item === "solZn" || item === "solCu") {
            const metal = item === "solZn" ? "Zn" : "Cu";
            const jaTinha = b.sol;
            const tinhaPlaca = b.placa;
            b.sol = metal;
            if (jaTinha) {
                return errar(`Você colocou ${NOMES[item]} no béquer ${ladoTexto(alvo)}, que já tinha solução. As soluções se misturaram! Na pilha, cada solução precisa ficar no seu próprio béquer.`);
            }
            if (tinhaPlaca) {
                return errar("A placa foi colocada antes da solução. Primeiro encha o béquer com a solução e só depois mergulhe a placa de metal.");
            }
            return conferir();
        }

        if (item === "placaZn" || item === "placaCu") {
            const metal = item === "placaZn" ? "Zn" : "Cu";
            const jaTinha = b.placa;
            b.placa = metal;
            if (jaTinha) {
                return errar(`O béquer ${ladoTexto(alvo)} já tinha uma placa. Cada béquer recebe só um metal: o zinco fica num e o cobre no outro.`);
            }
            if (!b.sol) {
                return errar(`Você colocou ${NOMES[item]} num béquer vazio. Sem solução não tem íons para a reação acontecer. Coloque a solução primeiro.`);
            }
            if (b.sol !== metal) {
                if (metal === "Zn") {
                    return errar("A placa de zinco foi parar na solução de CuSO₄. O zinco reage direto com o Cu²⁺ ali mesmo, e os elétrons não passam pelo fio. O zinco tem que ficar no ZnSO₄.");
                }
                return errar("A placa de cobre foi parar na solução de ZnSO₄. O cobre precisa ficar no CuSO₄, onde os íons Cu²⁺ recebem os elétrons e viram cobre metálico.");
            }
            return conferir();
        }
    }

    function conferir() {
        const tudoCerto = ["esq", "dir"].every((l) => estado[l].sol && estado[l].placa === estado[l].sol);

        if (estado.ponte && tudoCerto) {
            acender();
            return;
        }

        if (!estado.esq.sol || !estado.dir.sol) {
            dica.textContent = "Boa! Agora coloque a outra solução no béquer vazio.";
        } else if (!tudoCerto) {
            dica.textContent = "Soluções no lugar! Agora mergulhe cada placa na solução do seu próprio íon.";
        } else if (!estado.ponte) {
            dica.textContent = "Placas certas! O fio já liga as placas, mas falta fechar o circuito: coloque a ponte salina.";
        }
        desenhar();
    }

    // Quem é do 4º semestre de Informática leva zoeira quando erra
    function eh4Info() {
        try {
            const p = JSON.parse(localStorage.getItem("redoxQuestDados")).perfil;
            return p.curso === "info" && Number(p.semestre) === 4;
        } catch (e) {
            return false;
        }
    }

    function errar(mensagem) {
        estado.bloqueado = true;
        desenhar();
        bancada.classList.add("errou");
        dica.textContent = "Ops! Algo deu errado.";
        setTimeout(() => {
            const zoeira = eh4Info();
            $("erroTitulo").textContent = zoeira ? "Burro(a) demais! 🤡" : "Errado!";
            erroTexto.textContent = (zoeira ? "Do 4º de Informática e errou isso? " : "") + mensagem;
            telaErro.hidden = false;
            $("botaoRefazerErro").focus();
        }, semAnimacao ? 0 : 550);
    }

    function acender() {
        estado.acesa = true;
        concluiu = true;
        dica.textContent = "Acertou! Circuito fechado: os elétrons saem do zinco, passam pela lâmpada e chegam ao cobre.";
        desenhar();
        animarVoltimetro(1.10);
        iniciarParticulas();
    }

    function retirarPonte() {
        estado.ponte = false;
        estado.acesa = false;
        pararParticulas();
        animarVoltimetro(0);
        dica.textContent = "Sem a ponte salina, as cargas se acumulam e a corrente para. A lâmpada apagou! Coloque a ponte de novo.";
        desenhar();
    }

    function recomecar() {
        // Depois de acertar, começa de novo na tentativa 1
        tentativa = concluiu ? 1 : tentativa + 1;
        concluiu = false;
        estado = estadoInicial();
        selecionado = null;
        pararParticulas();
        cancelAnimationFrame(animacaoVolt);
        leituraVolt.textContent = "0,00 V";
        telaErro.hidden = true;
        bancada.classList.remove("errou");
        dica.textContent = "Comece colocando uma solução em cada béquer.";
        embaralharItens();
        desenhar();
    }

    function embaralharItens() {
        const caixa = $("itens");
        const lista = [...itens];
        for (let i = lista.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [lista[i], lista[j]] = [lista[j], lista[i]];
        }
        lista.forEach((el) => caixa.appendChild(el));
    }

    // ---------- Voltímetro ----------
    let animacaoVolt = null;
    function animarVoltimetro(alvo) {
        cancelAnimationFrame(animacaoVolt);
        const inicio = parseFloat(leituraVolt.textContent.replace(",", ".")) || 0;
        const t0 = performance.now();
        function passo(agora) {
            const t = Math.min(1, (agora - t0) / 700);
            const v = inicio + (alvo - inicio) * t;
            leituraVolt.textContent = v.toFixed(2).replace(".", ",") + " V";
            if (t < 1) animacaoVolt = requestAnimationFrame(passo);
        }
        animacaoVolt = requestAnimationFrame(passo);
    }

    // ---------- Elétrons no fio e íons na ponte ----------
    let particulas = [];
    let animacaoParticulas = null;

    function criarBolinha(grupo, classe, texto, raio) {
        const g = document.createElementNS(SVG, "g");
        g.setAttribute("class", classe);
        const c = document.createElementNS(SVG, "circle");
        c.setAttribute("r", raio);
        const t = document.createElementNS(SVG, "text");
        t.setAttribute("text-anchor", "middle");
        t.setAttribute("dy", "0.35em");
        t.textContent = texto;
        g.append(c, t);
        grupo.appendChild(g);
        return g;
    }

    function iniciarParticulas() {
        pararParticulas();

        // O zinco pode estar à esquerda ou à direita
        const zincoEsq = estado.esq.placa === "Zn";
        const sentido = zincoEsq ? 1 : -1;   // elétrons do Zn para o Cu; K⁺ vai para o lado do Cu
        $("poloEsq").textContent = zincoEsq ? "Ânodo (−)" : "Cátodo (+)";
        $("poloDir").textContent = zincoEsq ? "Cátodo (+)" : "Ânodo (−)";
        $("poloEsq").setAttribute("class", "lab-polo " + (zincoEsq ? "lab-polo-ox" : "lab-polo-red"));
        $("poloDir").setAttribute("class", "lab-polo " + (zincoEsq ? "lab-polo-red" : "lab-polo-ox"));

        const totalFio = trilhaEletrons.getTotalLength();
        const totalPonte = trilhaPonte.getTotalLength();

        for (let i = 0; i < 9; i++) {
            particulas.push({ el: criarBolinha(grupoEletrons, "lab-eletron", "e⁻", 10),
                trilha: trilhaEletrons, total: totalFio, fase: i / 9, sentido, velocidade: 0.11 });
        }
        for (let i = 0; i < 4; i++) {
            particulas.push({ el: criarBolinha(grupoIons, "lab-ion lab-ion-k", "K⁺", 11),
                trilha: trilhaPonte, total: totalPonte, fase: i / 4, sentido, velocidade: 0.06 });
            particulas.push({ el: criarBolinha(grupoIons, "lab-ion lab-ion-no3", "NO₃⁻", 11),
                trilha: trilhaPonte, total: totalPonte, fase: (i + 0.5) / 4, sentido: -sentido, velocidade: 0.06 });
        }

        let ultimo = performance.now();
        function quadro(agora) {
            const dt = semAnimacao ? 0 : (agora - ultimo) / 1000;
            ultimo = agora;
            for (const p of particulas) {
                p.fase = (p.fase + p.velocidade * dt) % 1;
                const f = p.sentido === 1 ? p.fase : 1 - p.fase;
                const pt = p.trilha.getPointAtLength(f * p.total);
                p.el.setAttribute("transform", `translate(${pt.x} ${pt.y})`);
            }
            animacaoParticulas = requestAnimationFrame(quadro);
        }
        animacaoParticulas = requestAnimationFrame(quadro);
    }

    function pararParticulas() {
        cancelAnimationFrame(animacaoParticulas);
        particulas.forEach((p) => p.el.remove());
        particulas = [];
    }

    // ---------- Onde o material foi solto ----------
    function alvoNoPonto(clientX, clientY, item) {
        const r = cena.getBoundingClientRect();
        if (clientX < r.left || clientX > r.right || clientY < r.top || clientY > r.bottom) return null;
        const p = cena.createSVGPoint();
        p.x = clientX;
        p.y = clientY;
        const s = p.matrixTransform(cena.getScreenCTM().inverse());
        if (s.y < 130 || s.y > 455) return null;
        if (item === "ponte") return "ponte";
        if (s.x < 60 || s.x > 580) return null;
        return s.x < 320 ? "esq" : "dir";
    }

    function marcarAlvo(alvo) {
        $("alvoEsq").classList.toggle("ativo", alvo === "esq");
        $("alvoDir").classList.toggle("ativo", alvo === "dir");
        $("alvoPonte").classList.toggle("ativo", alvo === "ponte");
    }

    // ---------- Arrastar os materiais (mouse e toque) ----------
    let arraste = null;

    itens.forEach((el) => {
        el.addEventListener("pointerdown", (evento) => {
            if (el.disabled) return;
            evento.preventDefault();
            el.setPointerCapture(evento.pointerId);
            arraste = { el, item: el.dataset.item, x0: evento.clientX, y0: evento.clientY, fantasma: null };
        });

        el.addEventListener("pointermove", (evento) => {
            if (!arraste || arraste.el !== el) return;
            const dx = evento.clientX - arraste.x0;
            const dy = evento.clientY - arraste.y0;

            if (!arraste.fantasma && Math.hypot(dx, dy) > 8) {
                const f = el.cloneNode(true);
                f.classList.add("lab-fantasma");
                document.body.appendChild(f);
                arraste.fantasma = f;
                bancada.classList.add("arrastando");
                bancada.dataset.arrastando = arraste.item;
                el.classList.add("pegando");
            }
            if (arraste.fantasma) {
                arraste.fantasma.style.left = evento.clientX + "px";
                arraste.fantasma.style.top = evento.clientY + "px";
                marcarAlvo(alvoNoPonto(evento.clientX, evento.clientY, arraste.item));
            }
        });

        function soltar(evento, cancelado) {
            if (!arraste || arraste.el !== el) return;
            const a = arraste;
            arraste = null;
            el.classList.remove("pegando");
            bancada.classList.remove("arrastando");
            delete bancada.dataset.arrastando;
            marcarAlvo(null);

            if (a.fantasma) {
                a.fantasma.remove();
                if (cancelado) return;
                const alvo = alvoNoPonto(evento.clientX, evento.clientY, a.item);
                if (alvo) aplicar(a.item, alvo);
                else dica.textContent = "Solte o material em cima de um dos béqueres.";
            } else if (!cancelado) {
                // Toque rápido: escolhe o material, depois toca no béquer
                selecionado = selecionado === a.item ? null : a.item;
                if (selecionado) {
                    dica.textContent = selecionado === "ponte"
                        ? "Agora toque na bancada para colocar a ponte salina."
                        : `Agora toque no béquer onde quer colocar ${NOMES[selecionado]}.`;
                }
                desenhar();
            }
        }

        el.addEventListener("pointerup", (e) => soltar(e, false));
        el.addEventListener("pointercancel", (e) => soltar(e, true));
    });

    // Modo toque: material escolhido + toque na bancada
    cena.addEventListener("click", (evento) => {
        if (!selecionado) return;
        const alvo = alvoNoPonto(evento.clientX, evento.clientY, selecionado);
        if (alvo) aplicar(selecionado, alvo);
    });

    $("botaoRefazerErro").addEventListener("click", recomecar);
    $("botaoRefazer").addEventListener("click", recomecar);
    botaoRetirar.addEventListener("click", retirarPonte);

    estado = estadoInicial();
    tentativa = 1;
    embaralharItens();
    desenhar();
})();
