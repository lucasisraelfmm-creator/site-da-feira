
document.addEventListener("DOMContentLoaded", () => {
    const CHAVE = "redoxQuestDados";

    const indice = Number(document.body.dataset.missao);

    const missoes = [
        {
            titulo: "O mundo dos elétrons",
            perguntas: [
                {
                    pergunta: "O que são elétrons?",
                    opcoes: [
                        "Partículas com carga negativa",
                        "Partículas com carga positiva",
                        "Partículas sem carga elétrica",
                        "Tipos de moléculas"
                    ],
                    correta: 0,
                    explicacao: "Os elétrons são partículas subatômicas com carga negativa. Eles ficam ao redor do núcleo e podem ser transferidos durante reações químicas."
                },
                {
                    pergunta: "O que pode acontecer quando uma espécie química perde elétrons?",
                    opcoes: [
                        "Ela sofre redução",
                        "Ela sofre oxidação",
                        "Ela congela",
                        "Ela deixa de ser matéria"
                    ],
                    correta: 1,
                    explicacao: "A perda de elétrons é chamada de oxidação. Lembre-se: OXIDAÇÃO = PERDA de elétrons."
                },
                {
                    pergunta: "O que significa a sigla REDOX?",
                    opcoes: [
                        "Redução e oxidação",
                        "Reação e dissolução",
                        "Energia e temperatura",
                        "Radiação e oxigênio"
                    ],
                    correta: 0,
                    explicacao: "REDOX reúne as palavras redução e oxidação. As duas transformações acontecem juntas quando ocorre transferência de elétrons."
                }
            ]
        },
        {
            titulo: "Perdendo elétrons",
            perguntas: [
                {
                    pergunta: "Quando uma espécie química perde elétrons, ela sofre:",
                    opcoes: [
                        "Redução",
                        "Oxidação",
                        "Fusão",
                        "Condensação"
                    ],
                    correta: 1,
                    explicacao: "Oxidação é a perda de elétrons. Durante esse processo, o número de oxidação (NOX) da espécie aumenta."
                },
                {
                    pergunta: "Qual é um exemplo de oxidação no cotidiano?",
                    opcoes: [
                        "Gelo derretendo",
                        "Água evaporando",
                        "Ferro enferrujando",
                        "Papel sendo dobrado"
                    ],
                    correta: 2,
                    explicacao: "O ferro enferruja ao reagir com oxigênio e umidade. Nesse processo, o ferro perde elétrons e forma compostos que constituem a ferrugem."
                },
                {
                    pergunta: "Durante a oxidação, o NOX da espécie:",
                    opcoes: [
                        "Aumenta",
                        "Diminui",
                        "Sempre fica zero",
                        "Não pode ser alterado"
                    ],
                    correta: 0,
                    explicacao: "Na oxidação, o NOX aumenta porque a espécie perde elétrons. Esse é outro jeito de identificar uma oxidação."
                }
            ]
        },
        {
            titulo: "Recebendo elétrons",
            perguntas: [
                {
                    pergunta: "Quando uma espécie química recebe elétrons, acontece:",
                    opcoes: [
                        "Oxidação",
                        "Redução",
                        "Combustão obrigatoriamente",
                        "Evaporação"
                    ],
                    correta: 1,
                    explicacao: "A redução ocorre quando uma espécie recebe elétrons. Guarde: REDUÇÃO = RECEBIMENTO de elétrons."
                },
                {
                    pergunta: "Durante a redução, o NOX da espécie:",
                    opcoes: [
                        "Aumenta",
                        "Permanece sempre igual",
                        "Diminui",
                        "Desaparece"
                    ],
                    correta: 2,
                    explicacao: "Quando uma espécie ganha elétrons, seu número de oxidação diminui. Por isso, a redução pode ser identificada pela diminuição do NOX."
                },
                {
                    pergunta: "Em uma reação REDOX, a oxidação e a redução:",
                    opcoes: [
                        "Acontecem juntas",
                        "Nunca acontecem na mesma reação",
                        "São exatamente a mesma coisa",
                        "Não envolvem elétrons"
                    ],
                    correta: 0,
                    explicacao: "Os elétrons perdidos por uma espécie são recebidos por outra. Por isso, oxidação e redução acontecem simultaneamente."
                }
            ]
        },
        {
            titulo: "REDOX no mundo tecnológico",
            perguntas: [
                {
                    pergunta: "Qual é a função das reações REDOX nas pilhas?",
                    opcoes: [
                        "Impedir a circulação de elétrons",
                        "Produzir apenas luz",
                        "Converter energia química em energia elétrica",
                        "Transformar metal em plástico"
                    ],
                    correta: 2,
                    explicacao: "As pilhas utilizam reações de oxidação e redução para transformar energia química em energia elétrica. A transferência de elétrons permite o funcionamento dos aparelhos."
                },
                {
                    pergunta: "Qual tecnologia utiliza reações eletroquímicas para armazenar e fornecer energia?",
                    opcoes: [
                        "Bateria de notebook",
                        "Teclado de computador",
                        "Tela de monitor",
                        "Cabo USB"
                    ],
                    correta: 0,
                    explicacao: "As baterias de notebooks armazenam energia por meio de processos eletroquímicos. Nas baterias de íons de lítio, por exemplo, ocorrem processos de transferência de elétrons."
                },
                {
                    pergunta: "Por que as baterias recarregáveis são importantes?",
                    opcoes: [
                        "Porque não precisam de energia",
                        "Porque podem armazenar e fornecer energia novamente",
                        "Porque eliminam a necessidade de eletricidade",
                        "Porque impedem reações químicas"
                    ],
                    correta: 1,
                    explicacao: "Durante a recarga, a energia elétrica é usada para reverter as reações químicas da bateria. Depois, ela pode fornecer energia ao aparelho novamente."
                }
            ]
        }
    ];

    const medalhas = [
        { id: "perfil", nome: "Novo cientista", condicao: d => !!d.perfil },
        { id: "primeiro_acerto", nome: "Primeiro acerto", condicao: d => d.respostasCorretas >= 1 },
        { id: "primeira_missao", nome: "Primeira jornada", condicao: d => d.missoesConcluidas.length >= 1 },
        { id: "cinco_acertos", nome: "Mente brilhante", condicao: d => d.respostasCorretas >= 5 },
        { id: "cem_xp", nome: "Acumulador de XP", condicao: d => d.xp >= 100 },
        { id: "tres_missoes", nome: "Explorador REDOX", condicao: d => d.missoesConcluidas.length >= 3 },
        { id: "dez_acertos", nome: "Especialista", condicao: d => d.respostasCorretas >= 10 },
        { id: "todas_missoes", nome: "Mestre REDOX", condicao: d => d.missoesConcluidas.length === 4 }
    ];

    function carregarDados() {
        try {
            const salvos = JSON.parse(localStorage.getItem(CHAVE));

            return {
                perfil: null,
                xp: 0,
                medalhas: [],
                missoesConcluidas: [],
                respostasCorretas: 0,
                respostasRespondidas: 0,
                ...salvos,
                medalhas: Array.isArray(salvos?.medalhas) ? salvos.medalhas : [],
                missoesConcluidas: Array.isArray(salvos?.missoesConcluidas)
                    ? salvos.missoesConcluidas : []
            };
        } catch {
            return {
                perfil: null,
                xp: 0,
                medalhas: [],
                missoesConcluidas: [],
                respostasCorretas: 0,
                respostasRespondidas: 0
            };
        }
    }

    let dados = carregarDados();

    if (!Number.isInteger(indice) || !missoes[indice]) {
        window.location.replace("../index.html");
        return;
    }

    if (!dados.perfil) {
        window.location.replace("../index.html");
        return;
    }

    if (indice > 0 && !dados.missoesConcluidas.includes(indice - 1)) {
        // missão bloqueada: volta para a lista de missões
        window.location.replace("../index.html#missoes");
        return;
    }

    const perguntaElemento = document.getElementById("perguntaQuiz");
    const opcoesElemento = document.getElementById("opcoesQuiz");
    const feedbackElemento = document.getElementById("feedbackQuiz");
    const numeroElemento = document.getElementById("numeroPergunta");
    const porcentagemElemento = document.getElementById("progressoTexto");
    const barraElemento = document.getElementById("progressoQuiz");
    const botaoProximo = document.getElementById("proximaPergunta");
    const xpElemento = document.getElementById("xpMissao");

    const perguntas = missoes[indice].perguntas;

    let atual = 0;
    let escolha = null;
    let respondeu = false;
    let acertos = 0;
    let xpGanho = 0;

    const jaConcluida = dados.missoesConcluidas.includes(indice);

    function salvar() {
        localStorage.setItem(CHAVE, JSON.stringify(dados));
    }

    function atualizarXP() {
        xpElemento.textContent = `${dados.xp} XP`;
    }

    function verificarMedalhas() {
        medalhas.forEach(medalha => {
            if (!dados.medalhas.includes(medalha.id) && medalha.condicao(dados)) {
                dados.medalhas.push(medalha.id);
                mostrarAviso(`🏅 Nova medalha: ${medalha.nome}!`);
            }
        });

        salvar();
    }

    let avisoTimer;

    function mostrarAviso(mensagem) {
        let aviso = document.getElementById("avisoMissao");

        if (!aviso) {
            aviso = document.createElement("div");
            aviso.id = "avisoMissao";
            aviso.className = "notificacao";
            document.body.appendChild(aviso);
        }

        aviso.textContent = mensagem;
        aviso.classList.add("mostrar");

        clearTimeout(avisoTimer);
        avisoTimer = setTimeout(() => aviso.classList.remove("mostrar"), 3000);
    }

    function carregarPergunta() {
        escolha = null;
        respondeu = false;

        const pergunta = perguntas[atual];
        perguntaElemento.textContent = pergunta.pergunta;
        opcoesElemento.innerHTML = "";
        feedbackElemento.hidden = true;
        feedbackElemento.className = "feedback-quiz";

        botaoProximo.disabled = true;
        botaoProximo.textContent = "Escolha uma resposta";

        numeroElemento.textContent = `Questão ${atual + 1} de ${perguntas.length}`;

        const progresso = Math.round((atual / perguntas.length) * 100);
        porcentagemElemento.textContent = `${progresso}%`;
        barraElemento.style.width = `${progresso}%`;

        pergunta.opcoes.forEach((texto, i) => {
            const botao = document.createElement("button");
            botao.type = "button";
            botao.className = "opcao-quiz";
            botao.textContent = texto;

            botao.addEventListener("click", () => {
                if (respondeu) return;

                escolha = i;

                opcoesElemento.querySelectorAll("button").forEach((b, j) => {
                    b.classList.toggle("selecionada", j === i);
                });

                botaoProximo.disabled = false;
                botaoProximo.textContent = "Conferir resposta";
            });

            opcoesElemento.appendChild(botao);
        });
    }

    function conferirResposta() {
        if (escolha === null || respondeu) return;

        respondeu = true;

        const pergunta = perguntas[atual];
        const acertou = escolha === pergunta.correta;

        opcoesElemento.querySelectorAll("button").forEach((botao, i) => {
            botao.disabled = true;

            if (i === pergunta.correta) botao.classList.add("correta");
            if (i === escolha && !acertou) botao.classList.add("errada");
        });

        dados.respostasRespondidas = (dados.respostasRespondidas || 0) + 1;

        if (acertou) {
            acertos++;
            dados.respostasCorretas = (dados.respostasCorretas || 0) + 1;

            if (!jaConcluida) {
                dados.xp += 10;
                xpGanho += 10;
            }

            feedbackElemento.className = "feedback-quiz acerto";
            feedbackElemento.innerHTML =
                `<strong>🎉 Muito bem! Resposta correta!</strong><p>${pergunta.explicacao}</p>`;
        } else {
            feedbackElemento.className = "feedback-quiz erro";
            feedbackElemento.innerHTML =
                `<strong>💡 Vamos aprender!</strong>
                 <p>${pergunta.explicacao}</p>
                 <p><strong>Resposta correta:</strong> ${pergunta.opcoes[pergunta.correta]}</p>`;
        }

        feedbackElemento.hidden = false;
        botaoProximo.textContent =
            atual === perguntas.length - 1 ? "Finalizar missão" : "Próxima pergunta";

        salvar();
        atualizarXP();
        verificarMedalhas();
    }

    function concluirMissao() {
        if (!dados.missoesConcluidas.includes(indice)) {
            dados.missoesConcluidas.push(indice);
            dados.xp += 30;
            xpGanho += 30;
        }

        verificarMedalhas();
        salvar();
        atualizarXP();

        perguntaElemento.textContent = "Missão concluída! 🎉";
        opcoesElemento.innerHTML = "";

        numeroElemento.textContent = "Etapa finalizada";
        porcentagemElemento.textContent = "100%";
        barraElemento.style.width = "100%";

        feedbackElemento.className = "feedback-quiz acerto";
        feedbackElemento.innerHTML = `
            <strong>🏆 Parabéns, ${dados.perfil.nome}!</strong>
            <p>Você concluiu: ${missoes[indice].titulo}.</p>
            <p>Respostas corretas: ${acertos} de ${perguntas.length}.</p>
            <p>XP conquistado nesta tentativa: ${xpGanho} XP.</p>
            <p>Seu progresso foi salvo!</p>
        `;
        feedbackElemento.hidden = false;

        if (indice < missoes.length - 1) {
            botaoProximo.textContent = "Ir para a próxima missão";
        } else {
            botaoProximo.textContent = "Ver minhas medalhas";
        }

        botaoProximo.disabled = false;
        botaoProximo.onclick = () => {
            window.location.href = indice < missoes.length - 1
                ? `missao${indice + 2}.html`
                : "../index.html#medalhas";
        };
    }

    botaoProximo.addEventListener("click", () => {
        if (botaoProximo.onclick) return;

        if (!respondeu) {
            conferirResposta();
            return;
        }

        atual++;

        if (atual < perguntas.length) {
            carregarPergunta();
        } else {
            concluirMissao();
        }
    });

    document.title = `Missão ${indice + 1} | REDOX QUEST`;

    const titulo = document.getElementById("nomeFase");
    if (titulo) titulo.textContent = missoes[indice].titulo;

    atualizarXP();
    carregarPergunta();
});
