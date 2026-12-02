// ============================================
// REDOX QUEST - EXPERIMENTO: PILHA DE DANIELL
// O usuário arrasta a ponte salina até os béqueres.
// Com o circuito fechado, a lâmpada acende, os elétrons
// andam pelo fio (Zn → Cu) e os íons andam na ponte.
// ============================================

(function () {
    const cena = document.getElementById("cena");
    const ponte = document.getElementById("ponte");
    const bancada = document.getElementById("bancada");
    const dica = document.getElementById("dica");
    const leituraVolt = document.getElementById("leituraVolt");
    const botaoEncaixar = document.getElementById("botaoEncaixar");
    const botaoRetirar = document.getElementById("botaoRetirar");
    const explicacao = document.getElementById("explicacao");
    const passoPonte = document.getElementById("passoPonte");
    const passoLampada = document.getElementById("passoLampada");
    const trilhaEletrons = document.getElementById("trilhaEletrons");
    const trilhaPonte = document.getElementById("trilhaPonte");
    const grupoEletrons = document.getElementById("grupoEletrons");
    const grupoIons = document.getElementById("grupoIons");

    const SVG = "http://www.w3.org/2000/svg";
    const INICIO = { x: 0, y: 262 };   // ponte na bandeja
    const DISTANCIA_ENCAIXE = 110;      // quão perto precisa soltar

    const semAnimacao = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let pos = { ...INICIO };
    let encaixada = false;
    let arrastando = false;
    let moveu = false;
    let pegada = { x: 0, y: 0 };
    let animacaoVolta = null;

    // ---------- Posição da ponte ----------
    function moverPonte(x, y) {
        pos = { x, y };
        ponte.setAttribute("transform", `translate(${x} ${y})`);
    }

    function pontoNoSvg(evento) {
        const p = cena.createSVGPoint();
        p.x = evento.clientX;
        p.y = evento.clientY;
        return p.matrixTransform(cena.getScreenCTM().inverse());
    }

    function animarAte(destX, destY, aoTerminar) {
        cancelAnimationFrame(animacaoVolta);
        const de = { ...pos };
        const duracao = semAnimacao ? 1 : 320;
        const t0 = performance.now();

        function passo(agora) {
            const t = Math.min(1, (agora - t0) / duracao);
            const e = 1 - Math.pow(1 - t, 3);
            moverPonte(de.x + (destX - de.x) * e, de.y + (destY - de.y) * e);
            if (t < 1) animacaoVolta = requestAnimationFrame(passo);
            else if (aoTerminar) aoTerminar();
        }
        animacaoVolta = requestAnimationFrame(passo);
    }

    // ---------- Ligar / desligar a pilha ----------
    function encaixar() {
        ponte.classList.remove("arrastando");
        animarAte(0, 0, () => {
            encaixada = true;
            bancada.classList.add("acesa");
            ponte.setAttribute("aria-label", "Ponte salina encaixada. Aperte Enter para retirar.");
            passoPonte.classList.add("feito");
            passoLampada.classList.add("feito");
            botaoEncaixar.hidden = true;
            botaoRetirar.hidden = false;
            explicacao.hidden = false;
            dica.textContent = "Circuito fechado! Os elétrons saem do zinco, passam pela lâmpada e chegam ao cobre.";
            animarVoltimetro(1.10);
            iniciarParticulas();
        });
    }

    function retirar() {
        encaixada = false;
        bancada.classList.remove("acesa");
        ponte.setAttribute("aria-label", "Ponte salina. Arraste até os béqueres ou aperte Enter para encaixar.");
        passoPonte.classList.remove("feito");
        passoLampada.classList.remove("feito");
        botaoEncaixar.hidden = false;
        botaoRetirar.hidden = true;
        dica.textContent = "Sem a ponte salina, as cargas se acumulam e a corrente para. A lâmpada apagou!";
        animarVoltimetro(0);
        pararParticulas();
        animarAte(INICIO.x, INICIO.y);
    }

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
    const QTD_ELETRONS = 9;
    const QTD_IONS = 4;   // de cada tipo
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

        const totalFio = trilhaEletrons.getTotalLength();
        const totalPonte = trilhaPonte.getTotalLength();

        for (let i = 0; i < QTD_ELETRONS; i++) {
            particulas.push({
                el: criarBolinha(grupoEletrons, "lab-eletron", "e⁻", 10),
                trilha: trilhaEletrons, total: totalFio,
                fase: i / QTD_ELETRONS, sentido: 1, velocidade: 0.11
            });
        }
        for (let i = 0; i < QTD_IONS; i++) {
            // K⁺ vai para o cátodo (direita); NO₃⁻ vai para o ânodo (esquerda)
            particulas.push({
                el: criarBolinha(grupoIons, "lab-ion lab-ion-k", "K⁺", 11),
                trilha: trilhaPonte, total: totalPonte,
                fase: i / QTD_IONS, sentido: 1, velocidade: 0.06
            });
            particulas.push({
                el: criarBolinha(grupoIons, "lab-ion lab-ion-no3", "NO₃⁻", 11),
                trilha: trilhaPonte, total: totalPonte,
                fase: (i + 0.5) / QTD_IONS, sentido: -1, velocidade: 0.06
            });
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

    // ---------- Arrastar (mouse e toque) ----------
    ponte.addEventListener("pointerdown", (evento) => {
        if (encaixada) return;
        cancelAnimationFrame(animacaoVolta);
        arrastando = true;
        moveu = false;
        const p = pontoNoSvg(evento);
        pegada = { x: p.x - pos.x, y: p.y - pos.y };
        ponte.setPointerCapture(evento.pointerId);
        ponte.classList.add("arrastando");
    });

    ponte.addEventListener("pointermove", (evento) => {
        if (!arrastando) return;
        const p = pontoNoSvg(evento);
        const x = Math.max(-240, Math.min(240, p.x - pegada.x));
        const y = Math.max(-200, Math.min(270, p.y - pegada.y));
        if (Math.abs(x - pos.x) + Math.abs(y - pos.y) > 2) moveu = true;
        moverPonte(x, y);
        bancada.classList.toggle("perto", Math.hypot(x, y) < DISTANCIA_ENCAIXE);
    });

    function soltar() {
        if (!arrastando) return;
        arrastando = false;
        bancada.classList.remove("perto");

        // Um toque sem arrastar também encaixa (mais fácil no celular)
        if (!moveu || Math.hypot(pos.x, pos.y) < DISTANCIA_ENCAIXE) {
            encaixar();
        } else {
            ponte.classList.remove("arrastando");
            dica.textContent = "Quase! Solte a ponte com uma ponta em cada béquer.";
            animarAte(INICIO.x, INICIO.y);
        }
    }

    ponte.addEventListener("pointerup", soltar);
    ponte.addEventListener("pointercancel", soltar);

    // Clicar na ponte já encaixada retira
    ponte.addEventListener("click", () => {
        if (encaixada && !arrastando && !moveu) retirar();
        moveu = false;
    });

    // Teclado
    ponte.addEventListener("keydown", (evento) => {
        if (evento.key === "Enter" || evento.key === " ") {
            evento.preventDefault();
            encaixada ? retirar() : encaixar();
        }
    });

    botaoEncaixar.addEventListener("click", encaixar);
    botaoRetirar.addEventListener("click", retirar);
})();
