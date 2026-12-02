
// ============================================
// REDOX QUEST - SCRIPT PRINCIPAL
// ============================================

const CHAVE_DADOS = "redoxQuestDados";
const CHAVE_TEMA = "redoxTema";
const TOTAL_MISSOES = 6;

// Seleciona elementos do HTML
const $ = (id) => document.getElementById(id);


// ============================================
// DADOS DO JOGADOR
// ============================================

function carregarDados() {
    try {
        const dadosSalvos = JSON.parse(
            localStorage.getItem(CHAVE_DADOS)
        );

        if (dadosSalvos && typeof dadosSalvos === "object") {
            return {
                perfil: dadosSalvos.perfil || null,
                xp: Number(dadosSalvos.xp) || 0,
                medalhas: Array.isArray(dadosSalvos.medalhas)
                    ? dadosSalvos.medalhas : [],
                missoesConcluidas: Array.isArray(
                    dadosSalvos.missoesConcluidas
                ) ? dadosSalvos.missoesConcluidas : [],
                respostasCorretas: Number(
                    dadosSalvos.respostasCorretas
                ) || 0,
                respostasRespondidas: Number(
                    dadosSalvos.respostasRespondidas
                ) || 0
            };
        }
    } catch (erro) {
        console.error("Erro ao carregar os dados:", erro);
    }

    return {
        perfil: null,
        xp: 0,
        medalhas: [],
        missoesConcluidas: [],
        respostasCorretas: 0,
        respostasRespondidas: 0
    };
}

let dados = carregarDados();

function salvarDados() {
    localStorage.setItem(CHAVE_DADOS, JSON.stringify(dados));
    // avisa o js/nuvem.js para mandar para o banco de dados
    window.dispatchEvent(new Event("redox:salvo"));
}


// ============================================
// ELEMENTOS DO PERFIL
// ============================================

let avatarEscolhido = "👩‍🔬";

// Cursos e semestres de cada um
const CURSOS = {
    info: { nome: "Informática", semestres: [1, 2, 3, 4] },
    log: { nome: "Logística", semestres: [1, 2, 3, 4, 5, 6] },
    edf: { nome: "Edificações", semestres: [1, 2, 3, 4, 5, 6] },
    dcc: { nome: "DCC", semestres: [5, 6] },
    docente: { nome: "Docente", semestres: [] },
    visitante: { nome: "Visitante", semestres: [] }
};

const campoCurso = $("campoCurso");
const campoSemestre = $("campoSemestre");

function preencherSemestres(curso, semestreEscolhido) {
    const info = CURSOS[curso];
    const visitante = curso === "visitante" || curso === "docente";   // sem semestre

    $("caixaSemestre").hidden = visitante;
    campoSemestre.disabled = !info || visitante;
    campoSemestre.required = !visitante;

    campoSemestre.innerHTML = info && !visitante
        ? `<option value="" disabled ${semestreEscolhido ? "" : "selected"}>Escolha o semestre</option>` +
          info.semestres.map(n =>
              `<option value="${n}" ${n === semestreEscolhido ? "selected" : ""}>${n}º semestre</option>`
          ).join("")
        : `<option value="" disabled selected>Escolha o curso</option>`;
}

if (campoCurso) {
    // "input" e "change": alguns celulares só disparam um dos dois
    campoCurso.addEventListener("change", () => preencherSemestres(campoCurso.value, null));
    campoCurso.addEventListener("input", () => preencherSemestres(campoCurso.value, null));
}

function textoCurso(perfil) {
    if (!perfil || !CURSOS[perfil.curso]) return "";
    if (!CURSOS[perfil.curso].semestres.length) return CURSOS[perfil.curso].nome;
    return `${perfil.semestre}º ${CURSOS[perfil.curso].nome}`;
}

const modal = $("modalPerfil");
const formulario = $("formPerfil");
const campoNome = $("campoNome");

function abrirModal() {
    if (!modal) return;

    if (dados.perfil) {
        campoNome.value = dados.perfil.nome;
        avatarEscolhido = dados.perfil.avatar;
        campoCurso.value = CURSOS[dados.perfil.curso] ? dados.perfil.curso : "";
        preencherSemestres(campoCurso.value, dados.perfil.semestre || null);
    } else {
        campoNome.value = "";
        avatarEscolhido = "👩‍🔬";
        campoCurso.value = "";
        preencherSemestres("", null);
    }

    atualizarSelecaoAvatar();

    $("tituloModal").textContent = dados.perfil
        ? "Editar seu perfil"
        : "Crie seu perfil!";

    modal.classList.add("ativo");
    modal.setAttribute("aria-hidden", "false");

    campoNome.focus();
}

function fecharModal() {
    if (!modal) return;

    modal.classList.remove("ativo");
    modal.setAttribute("aria-hidden", "true");
}

function atualizarSelecaoAvatar() {
    document.querySelectorAll(".avatar-opcao").forEach(botao => {
        const selecionado =
            botao.dataset.avatar === avatarEscolhido;

        botao.classList.toggle("selecionado", selecionado);
    });
}


// Escolher avatar
document.querySelectorAll(".avatar-opcao").forEach(botao => {
    botao.addEventListener("click", () => {
        avatarEscolhido = botao.dataset.avatar;
        atualizarSelecaoAvatar();
    });
});


// Salvar perfil
if (formulario) {
    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();

        const nome = campoNome.value.trim();

        if (nome.length < 2) {
            mostrarNotificacao(
                "Digite um nome com pelo menos 2 caracteres."
            );
            return;
        }

        const curso = campoCurso.value;
        const semestre = Number(campoSemestre.value) || null;

        if (!CURSOS[curso]) {
            mostrarNotificacao("Escolha o seu curso.");
            return;
        }

        const temSemestre = CURSOS[curso].semestres.length > 0;

        if (temSemestre && !CURSOS[curso].semestres.includes(semestre)) {
            mostrarNotificacao("Escolha o seu semestre.");
            return;
        }

        dados.perfil = {
            nome: nome,
            avatar: avatarEscolhido,
            curso: curso,
            semestre: temSemestre ? semestre : null
        };

        salvarDados();

        verificarMedalhas();
        atualizarPagina();
        fecharModal();

        mostrarNotificacao(
            "Perfil salvo! Sua aventura REDOX começou. 🎉"
        );
    });
}


// Botões do perfil
$("botaoPerfil").addEventListener("click", abrirModal);
$("editarPerfil").addEventListener("click", abrirModal);
$("fecharPerfil").addEventListener("click", fecharModal);


// Fechar modal clicando fora dele
modal.addEventListener("click", (evento) => {
    if (evento.target === modal) {
        fecharModal();
    }
});


// O tema claro/noturno fica no arquivo js/tema.js


// ============================================
// SISTEMA DE NÍVEIS
// ============================================

function calcularNivel(xp) {
    if (xp >= 400) return 5;
    if (xp >= 260) return 4;
    if (xp >= 140) return 3;
    if (xp >= 50) return 2;

    return 1;
}

function nomeNivel(nivel) {
    const nomes = {
        1: "Iniciante",
        2: "Aprendiz REDOX",
        3: "Explorador",
        4: "Especialista",
        5: "Mestre REDOX"
    };

    return nomes[nivel] || "Iniciante";
}


// ============================================
// ATUALIZAR PAINEL DO JOGADOR
// ============================================

function atualizarPainel() {
    const nome = dados.perfil
        ? dados.perfil.nome
        : "Visitante";

    const avatar = dados.perfil
        ? dados.perfil.avatar
        : "👩‍🔬";

    const nivel = calcularNivel(dados.xp);

    $("nomeJogador").textContent = nome;
    $("avatarPainel").textContent = avatar;

    const curso = textoCurso(dados.perfil);
    $("nivelJogador").textContent =
        `Nível ${nivel} — ${nomeNivel(nivel)}` + (curso ? ` · ${curso}` : "");

    $("xpJogador").textContent = `${dados.xp} XP`;

    $("sequencia").textContent =
        dados.respostasCorretas;

    $("totalMedalhas").textContent =
        dados.medalhas.length;

    const concluidas = dados.missoesConcluidas.length;

    $("textoProgresso").textContent =
        `${concluidas} de ${TOTAL_MISSOES} missões`;

    $("barraProgresso").style.width =
        `${(concluidas / TOTAL_MISSOES) * 100}%`;

    $("botaoPerfil").innerHTML =
        `<svg class="icone" aria-hidden="true"><use href="#i-usuario"/></svg> ` +
        (dados.perfil ? "Meu perfil" : "Criar perfil");
}


// ============================================
// DESBLOQUEIO DAS MISSÕES
// ============================================

function atualizarMissoes() {
    const cards = document.querySelectorAll(".missao-card");

    cards.forEach((card, indice) => {
        const botao = card.querySelector(".btn-missao");

        const concluida =
            dados.missoesConcluidas.includes(indice);

        const desbloqueada =
            indice === 0 ||
            dados.missoesConcluidas.includes(indice - 1);

        card.classList.toggle("bloqueada", !desbloqueada);
        card.classList.toggle("concluida", concluida);

        const icone = (nome) =>
            `<svg class="icone" aria-hidden="true"><use href="#i-${nome}"/></svg>`;

        if (concluida) {
            botao.innerHTML = `${icone("repetir")} Jogar de novo`;
            botao.href = `MISSOES/missao${indice + 1}.html`;
            botao.classList.add("concluida");
            botao.classList.remove("bloqueada");
        } else if (desbloqueada) {
            botao.innerHTML = `${icone("play")} Iniciar missão`;
            botao.href = `MISSOES/missao${indice + 1}.html`;
            botao.classList.remove("bloqueada");
        } else {
            botao.innerHTML = `${icone("cadeado")} Bloqueada`;
            botao.removeAttribute("href");
            botao.classList.add("bloqueada");
        }
    });
}


// Impedir abertura de missões bloqueadas
document.querySelectorAll(".missao-card").forEach(card => {
    const botao = card.querySelector(".btn-missao");

    botao.addEventListener("click", (evento) => {
        const indice = Number(card.dataset.missao);

        const desbloqueada =
            indice === 0 ||
            dados.missoesConcluidas.includes(indice - 1);

        if (!dados.perfil) {
            evento.preventDefault();
            abrirModal();
            mostrarNotificacao(
                "Crie seu perfil antes de começar a jogar."
            );
            return;
        }

        if (!desbloqueada) {
            evento.preventDefault();
            mostrarNotificacao(
                "Conclua a missão anterior para desbloquear esta!"
            );
        }
    });
});


// ============================================
// SISTEMA DE MEDALHAS
// ============================================

const listaMedalhas = [
    {
        id: "perfil",
        nome: "Primeiro passo",
        descricao: "Crie seu perfil."
    },
    {
        id: "primeiro_acerto",
        nome: "Primeiro acerto",
        descricao: "Acerte uma questão."
    },
    {
        id: "primeira_missao",
        nome: "Explorador REDOX",
        descricao: "Conclua sua primeira missão."
    },
    {
        id: "cinco_acertos",
        nome: "Mente brilhante",
        descricao: "Consiga cinco respostas corretas."
    },
    {
        id: "cem_xp",
        nome: "Centurião XP",
        descricao: "Acumule 100 XP."
    },
    {
        id: "tres_missoes",
        nome: "Quase lá!",
        descricao: "Conclua três missões."
    },
    {
        id: "dez_acertos",
        nome: "Especialista",
        descricao: "Consiga dez respostas corretas."
    },
    {
        id: "todas_missoes",
        nome: "Mestre REDOX",
        descricao: "Conclua todas as missões."
    }
];


function verificarMedalhas() {
    const novasMedalhas = [];

    if (dados.perfil) {
        novasMedalhas.push("perfil");
    }

    if (dados.respostasCorretas >= 1) {
        novasMedalhas.push("primeiro_acerto");
    }

    if (dados.missoesConcluidas.length >= 1) {
        novasMedalhas.push("primeira_missao");
    }

    if (dados.respostasCorretas >= 5) {
        novasMedalhas.push("cinco_acertos");
    }

    if (dados.xp >= 100) {
        novasMedalhas.push("cem_xp");
    }

    if (dados.missoesConcluidas.length >= 3) {
        novasMedalhas.push("tres_missoes");
    }

    if (dados.respostasCorretas >= 10) {
        novasMedalhas.push("dez_acertos");
    }

    if (dados.missoesConcluidas.length >= TOTAL_MISSOES) {
        novasMedalhas.push("todas_missoes");
    }

    novasMedalhas.forEach(id => {
        if (!dados.medalhas.includes(id)) {
            dados.medalhas.push(id);

            const medalha = listaMedalhas.find(
                item => item.id === id
            );

            if (medalha) {
                mostrarNotificacao(
                    `🏅 Nova medalha: ${medalha.nome}!`
                );
            }
        }
    });

    salvarDados();
    atualizarMedalhas();
}


function atualizarMedalhas() {
    document.querySelectorAll(".medalha").forEach(card => {
        const id = card.dataset.medalha;

        const conquistada = dados.medalhas.includes(id);

        card.classList.toggle("conquistada", conquistada);
        card.classList.toggle("bloqueada", !conquistada);

        const texto = card.querySelector("small");

        if (texto) {
            texto.textContent = conquistada
                ? "✓ Conquistada"
                : "Bloqueada";
        }
    });

    $("totalMedalhas").textContent = dados.medalhas.length;
}


// ============================================
// RANKING
// ============================================

// Lista que vem do banco de dados (null = ainda sem internet)
let rankingNuvem = null;
let meuIdNuvem = null;

function atualizarRanking() {
    const lista = $("listaRanking");

    if (!lista) return;

    let jogadores;

    if (rankingNuvem) {
        // Ranking de verdade: todo mundo que jogou
        jogadores = rankingNuvem.map(j => ({
            nome: j.nome, xp: j.xp, avatar: j.avatar,
            eu: j.id === meuIdNuvem
        }));
    } else {
        // Sem internet: mostra só quem joga neste aparelho
        jogadores = dados.perfil
            ? [{ nome: dados.perfil.nome, xp: dados.xp, avatar: dados.perfil.avatar, eu: true }]
            : [];
    }

    jogadores.sort((a, b) => b.xp - a.xp);

    lista.innerHTML = "";

    if (jogadores.length === 0) {
        const vazio = document.createElement("p");
        vazio.className = "ranking-vazio";
        vazio.textContent = "Ninguém jogou ainda. Crie seu perfil e seja o primeiro!";
        lista.appendChild(vazio);
        return;
    }

    // Mostra os 10 primeiros e, se você estiver mais abaixo, sua posição
    const minhaPosicao = jogadores.findIndex(j => j.eu);
    const mostrar = jogadores
        .map((j, i) => ({ ...j, posicao: i }))
        .filter(j => j.posicao < 10 || j.eu);

    mostrar.forEach((jogador) => {
        const indice = jogador.posicao;
        const item = document.createElement("div");
        item.className = "ranking-item";

        if (jogador.eu) item.classList.add("jogador-atual");
        if (indice < 3) item.classList.add(`podio-${indice + 1}`);
        if (indice >= 10 && minhaPosicao >= 10) item.classList.add("ranking-separado");

        const posicao = document.createElement("span");
        posicao.className = "ranking-posicao";
        posicao.textContent = `${indice + 1}º`;

        const avatar = document.createElement("span");
        avatar.className = "ranking-avatar";
        avatar.textContent = jogador.avatar;

        const nome = document.createElement("strong");
        nome.className = "ranking-nome";
        nome.textContent = jogador.nome;

        const pontos = document.createElement("span");
        pontos.className = "ranking-xp";
        pontos.textContent = `${jogador.xp} XP`;

        item.append(posicao, avatar, nome, pontos);
        lista.appendChild(item);
    });

    const total = $("totalJogadores");
    if (total) {
        total.textContent = rankingNuvem
            ? `${jogadores.length} ${jogadores.length === 1 ? "jogador" : "jogadores"} ao vivo`
            : "Sem internet: mostrando só este aparelho";
    }
}


// ============================================
// BANCO DE DADOS (eventos do js/nuvem.js)
// ============================================

window.addEventListener("redox:ranking", (evento) => {
    rankingNuvem = evento.detail.jogadores;
    meuIdNuvem = evento.detail.meuId;
    atualizarRanking();
});

// O ADM mudou alguma coisa no seu perfil
window.addEventListener("redox:atualizado", () => {
    dados = carregarDados();
    atualizarPagina();
});

// O ADM removeu o seu perfil
window.addEventListener("redox:removido", () => {
    dados = carregarDados();
    atualizarPagina();
    mostrarNotificacao("Seu perfil foi removido. Crie um novo para jogar.");
    abrirModal();
});

// Aviso geral e ranking ligado/desligado (definidos pelo ADM)
window.addEventListener("redox:config", (evento) => {
    const config = evento.detail || {};

    const faixa = $("avisoGeral");
    if (faixa) {
        const texto = (config.aviso || "").trim();
        faixa.hidden = !texto;
        $("avisoGeralTexto").textContent = texto;
    }

    const ranking = $("ranking");
    if (ranking) {
        ranking.hidden = config.rankingVisivel === false;
    }
});


// ============================================
// NOTIFICAÇÕES
// ============================================

let temporizadorNotificacao;

function mostrarNotificacao(mensagem) {
    const notificacao = $("notificacao");

    if (!notificacao) return;

    notificacao.textContent = mensagem;
    notificacao.classList.add("mostrar");

    clearTimeout(temporizadorNotificacao);

    temporizadorNotificacao = setTimeout(() => {
        notificacao.classList.remove("mostrar");
    }, 3000);
}


// ============================================
// BOTÃO COMEÇAR
// ============================================

$("botaoComecar").addEventListener("click", (evento) => {
    if (!dados.perfil) {
        evento.preventDefault();
        abrirModal();

        mostrarNotificacao(
            "Crie seu perfil para iniciar sua aventura!"
        );
    }
});


// ============================================
// ATUALIZAÇÃO GERAL
// ============================================

function atualizarPagina() {
    atualizarPainel();
    atualizarMissoes();
    atualizarMedalhas();
    atualizarRanking();
}


// ============================================
// INICIALIZAÇÃO
// ============================================

atualizarPagina();

verificarMedalhas();

// Se ainda não existe perfil, abrir o cadastro
if (!dados.perfil) {
    abrirModal();
}
