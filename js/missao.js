
document.addEventListener("DOMContentLoaded", () => {
    const CHAVE = "redoxQuestDados";

    const indice = Number(document.body.dataset.missao);

    // ============================================
    // AS 6 MISSÕES E SUAS PERGUNTAS
    // Para editar: troque o texto da pergunta, das
    // opções e o número da "correta" (começa em 0).
    // ============================================
    const missoes = [
        {
            titulo: "O mundo dos elétrons",
            perguntas: [
                {
                    pergunta: "O que são elétrons?",
                    opcoes: ["Partículas com carga negativa", "Partículas com carga positiva", "Partículas sem carga elétrica", "Tipos de moléculas"],
                    correta: 0,
                    explicacao: "Os elétrons são partículas subatômicas com carga negativa. Eles ficam ao redor do núcleo e podem passar de um átomo para outro nas reações químicas."
                },
                {
                    pergunta: "Onde ficam os elétrons em um átomo?",
                    opcoes: ["Dentro do núcleo, junto com os prótons", "Na eletrosfera, ao redor do núcleo", "Dentro dos nêutrons", "Fora do átomo, soltos no ar"],
                    correta: 1,
                    explicacao: "O núcleo tem prótons e nêutrons. Os elétrons ficam na eletrosfera, a região em volta do núcleo, e são justamente eles que participam das reações."
                },
                {
                    pergunta: "Em uma reação REDOX, o que passa de uma espécie química para outra?",
                    opcoes: ["Prótons", "Nêutrons", "Elétrons", "O núcleo inteiro"],
                    correta: 2,
                    explicacao: "Reações REDOX são reações de transferência de elétrons: uma espécie entrega elétrons e a outra recebe."
                },
                {
                    pergunta: "O que pode acontecer quando uma espécie química perde elétrons?",
                    opcoes: ["Ela sofre redução", "Ela sofre oxidação", "Ela congela", "Ela deixa de ser matéria"],
                    correta: 1,
                    explicacao: "A perda de elétrons se chama oxidação. Guarde assim: OXIDAÇÃO = PERDA de elétrons."
                },
                {
                    pergunta: "O que significa a sigla REDOX?",
                    opcoes: ["Redução e oxidação", "Reação e dissolução", "Energia e temperatura", "Radiação e oxigênio"],
                    correta: 0,
                    explicacao: "REDOX junta RED (redução) e OX (oxidação). As duas acontecem juntas sempre que há transferência de elétrons."
                },
                {
                    pergunta: "Qual partícula tem carga positiva e fica no núcleo do átomo?",
                    opcoes: ["Próton", "Elétron", "Nêutron", "Fóton"],
                    correta: 0,
                    explicacao: "O próton tem carga positiva e fica no núcleo, junto com os nêutrons (sem carga). O elétron, negativo, fica em volta."
                },
                {
                    pergunta: "Um átomo neutro que PERDE um elétron vira:",
                    opcoes: ["Um íon positivo (cátion)", "Um íon negativo (ânion)", "Um nêutron", "Uma molécula"],
                    correta: 0,
                    explicacao: "Perdendo um elétron (negativo), sobram mais prótons que elétrons e o átomo fica positivo: vira um cátion."
                },
                {
                    pergunta: "Um átomo neutro que GANHA elétrons vira:",
                    opcoes: ["Um íon negativo (ânion)", "Um íon positivo (cátion)", "Um próton", "Um gás nobre"],
                    correta: 0,
                    explicacao: "Ganhando elétrons, fica com mais cargas negativas que positivas: vira um ânion, como o Cl⁻."
                }
            ]
        },
        {
            titulo: "Perdendo elétrons",
            perguntas: [
                {
                    pergunta: "Quando uma espécie química perde elétrons, ela sofre:",
                    opcoes: ["Redução", "Oxidação", "Fusão", "Condensação"],
                    correta: 1,
                    explicacao: "Oxidação é a perda de elétrons. Nesse processo, o número de oxidação (NOX) da espécie aumenta."
                },
                {
                    pergunta: "Qual é um exemplo de oxidação no cotidiano?",
                    opcoes: ["Gelo derretendo", "Água evaporando", "Ferro enferrujando", "Papel sendo dobrado"],
                    correta: 2,
                    explicacao: "O ferro enferruja ao reagir com oxigênio e umidade. Ele perde elétrons e forma óxidos de ferro, que são a ferrugem. Derreter e evaporar são só mudanças de estado físico."
                },
                {
                    pergunta: "Durante a oxidação, o NOX da espécie:",
                    opcoes: ["Aumenta", "Diminui", "Sempre fica zero", "Não pode mudar"],
                    correta: 0,
                    explicacao: "Ao perder elétrons (que são negativos), a espécie fica mais positiva. Por isso o NOX aumenta na oxidação."
                },
                {
                    pergunta: "Na semirreação Zn → Zn²⁺ + 2e⁻, o que aconteceu com o zinco?",
                    opcoes: ["Ganhou 2 elétrons e reduziu", "Perdeu 2 elétrons e oxidou", "Não mudou nada", "Virou um gás"],
                    correta: 1,
                    explicacao: "O zinco começou neutro (NOX 0) e terminou como Zn²⁺ (NOX +2), liberando 2 elétrons. Perdeu elétrons, então oxidou."
                },
                {
                    pergunta: "A espécie que sofre oxidação (e entrega elétrons para a outra) é chamada de:",
                    opcoes: ["Agente oxidante", "Agente redutor", "Catalisador", "Solvente"],
                    correta: 1,
                    explicacao: "Quem oxida é o AGENTE REDUTOR, porque os elétrons que ele perde fazem a outra espécie reduzir. Parece invertido, mas é isso mesmo!"
                },
                {
                    pergunta: "Na reação 2Mg + O₂ → 2MgO, o que acontece com o magnésio?",
                    opcoes: ["Oxida: o NOX vai de 0 para +2", "Reduz: o NOX vai de 0 para −2", "O NOX não muda", "Ele vira oxigênio"],
                    correta: 0,
                    explicacao: "O magnésio começa sozinho (NOX 0) e no MgO fica com NOX +2. Perdeu 2 elétrons para o oxigênio: oxidou."
                },
                {
                    pergunta: "Por que o ferro enferruja mais rápido em cidades de praia?",
                    opcoes: ["Porque a umidade e o sal do ar aceleram a oxidação", "Porque o sol derrete o ferro", "Porque a areia pinta o metal", "Porque o vento esfria o ferro"],
                    correta: 0,
                    explicacao: "A água com sal conduz melhor a eletricidade e facilita a troca de elétrons, então o ferro oxida mais rápido."
                },
                {
                    pergunta: "Na semirreação Fe²⁺ → Fe³⁺ + e⁻, o ferro:",
                    opcoes: ["Oxidou, porque perdeu 1 elétron", "Reduziu, porque ganhou 1 elétron", "Não mudou nada", "Virou um ânion"],
                    correta: 0,
                    explicacao: "O ferro foi de +2 para +3 e soltou 1 elétron. NOX aumentou e perdeu elétron: oxidação."
                }
            ]
        },
        {
            titulo: "Recebendo elétrons",
            perguntas: [
                {
                    pergunta: "Quando uma espécie química recebe elétrons, acontece:",
                    opcoes: ["Oxidação", "Redução", "Combustão obrigatoriamente", "Evaporação"],
                    correta: 1,
                    explicacao: "A redução acontece quando uma espécie recebe elétrons. Guarde: REDUÇÃO = RECEBER elétrons."
                },
                {
                    pergunta: "Durante a redução, o NOX da espécie:",
                    opcoes: ["Aumenta", "Fica sempre igual", "Diminui", "Desaparece"],
                    correta: 2,
                    explicacao: "Ao ganhar elétrons (negativos), a carga da espécie fica menor. Por isso o NOX diminui, e daí vem o nome \"redução\"."
                },
                {
                    pergunta: "Na semirreação Cu²⁺ + 2e⁻ → Cu, o íon cobre:",
                    opcoes: ["Sofreu redução", "Sofreu oxidação", "Perdeu elétrons", "Virou um ânion"],
                    correta: 0,
                    explicacao: "O Cu²⁺ (NOX +2) recebeu 2 elétrons e virou cobre metálico (NOX 0). Ganhou elétrons e o NOX diminuiu: redução."
                },
                {
                    pergunta: "A espécie que sofre redução (e recebe os elétrons) é chamada de:",
                    opcoes: ["Agente oxidante", "Agente redutor", "Catalisador", "Produto final"],
                    correta: 0,
                    explicacao: "Quem reduz é o AGENTE OXIDANTE, porque ao puxar os elétrons ele faz a outra espécie oxidar."
                },
                {
                    pergunta: "Em uma reação REDOX, a oxidação e a redução:",
                    opcoes: ["Acontecem juntas", "Nunca acontecem na mesma reação", "São a mesma coisa", "Não envolvem elétrons"],
                    correta: 0,
                    explicacao: "Os elétrons que uma espécie perde são recebidos por outra. Por isso oxidação e redução acontecem sempre ao mesmo tempo."
                },
                {
                    pergunta: "Na reação Zn + Cu²⁺ → Zn²⁺ + Cu, quem sofre REDUÇÃO?",
                    opcoes: ["O íon Cu²⁺", "O zinco (Zn)", "O íon Zn²⁺", "Ninguém"],
                    correta: 0,
                    explicacao: "O Cu²⁺ recebe os 2 elétrons que o zinco perdeu e vira cobre metálico (NOX de +2 para 0): ele reduziu."
                },
                {
                    pergunta: "Na semirreação Ag⁺ + e⁻ → Ag, o que se forma?",
                    opcoes: ["Prata metálica, com NOX 0", "Prata com NOX +2", "Gás oxigênio", "O íon Ag²⁺"],
                    correta: 0,
                    explicacao: "O íon prata recebeu 1 elétron e virou prata metálica. É assim que se faz prateação de objetos."
                },
                {
                    pergunta: "Se o NOX de um elemento vai de +3 para 0 numa reação, ele:",
                    opcoes: ["Sofreu redução", "Sofreu oxidação", "Não reagiu", "Perdeu prótons"],
                    correta: 0,
                    explicacao: "O NOX diminuiu, então o elemento ganhou elétrons: isso é redução."
                }
            ]
        },
        {
            titulo: "REDOX na tecnologia",
            perguntas: [
                {
                    pergunta: "Qual é a função das reações REDOX nas pilhas?",
                    opcoes: ["Impedir a passagem de elétrons", "Produzir apenas luz", "Transformar energia química em energia elétrica", "Transformar metal em plástico"],
                    correta: 2,
                    explicacao: "Nas pilhas, a oxidação acontece de um lado e a redução do outro. Os elétrons passam pelo fio e fazem o aparelho funcionar."
                },
                {
                    pergunta: "Em uma pilha, o polo onde acontece a OXIDAÇÃO se chama:",
                    opcoes: ["Ânodo", "Cátodo", "Ponte salina", "Fusível"],
                    correta: 0,
                    explicacao: "Ânodo é onde ocorre a oxidação (saem os elétrons). Cátodo é onde ocorre a redução (chegam os elétrons). Dica: ânodo e oxidação começam com vogal; cátodo e redução, com consoante."
                },
                {
                    pergunta: "Qual destes aparelhos usa reações eletroquímicas para guardar e fornecer energia?",
                    opcoes: ["Bateria de celular", "Teclado do computador", "Tela do monitor", "Cabo USB"],
                    correta: 0,
                    explicacao: "As baterias de íons de lítio de celulares e notebooks guardam energia por meio de reações de transferência de elétrons."
                },
                {
                    pergunta: "Por que as baterias recarregáveis podem ser usadas várias vezes?",
                    opcoes: ["Porque não usam energia", "Porque a recarga inverte as reações químicas", "Porque não têm reações químicas", "Porque puxam energia do ar"],
                    correta: 1,
                    explicacao: "Ao carregar, a energia da tomada força as reações a acontecerem ao contrário. Depois a bateria pode fornecer energia de novo."
                },
                {
                    pergunta: "Por que pilhas e baterias NÃO devem ir para o lixo comum?",
                    opcoes: ["Porque podem ter metais tóxicos que contaminam o solo e a água", "Porque sempre explodem", "Porque são feitas de papel", "Não tem problema nenhum"],
                    correta: 0,
                    explicacao: "Muitas pilhas e baterias têm metais como chumbo, cádmio, mercúrio e lítio. O certo é levar a pontos de coleta."
                },
                {
                    pergunta: "Em uma pilha, o polo onde acontece a REDUÇÃO se chama:",
                    opcoes: ["Cátodo", "Ânodo", "Fio", "Interruptor"],
                    correta: 0,
                    explicacao: "No cátodo chegam os elétrons e acontece a redução. No ânodo saem os elétrons e acontece a oxidação."
                },
                {
                    pergunta: "Em uma pilha ligada a uma lâmpada, por onde os elétrons andam?",
                    opcoes: ["Pelo fio, do ânodo para o cátodo", "Pela ponte salina, do cátodo para o ânodo", "Pelo ar em volta da pilha", "Eles não se movem"],
                    correta: 0,
                    explicacao: "Os elétrons saem do ânodo (onde há oxidação), passam pelo fio acendendo a lâmpada e chegam ao cátodo."
                },
                {
                    pergunta: "Qual metal leve é muito usado nas baterias de celular e de carro elétrico?",
                    opcoes: ["Lítio", "Ouro", "Chumbo", "Mercúrio"],
                    correta: 0,
                    explicacao: "O lítio é o metal mais leve e perde elétrons com facilidade, ótimo para guardar muita energia em pouco peso."
                }
            ]
        },
        {
            titulo: "Calculando o NOX",
            perguntas: [
                {
                    pergunta: "Qual é o NOX de uma substância simples, como O₂, Fe ou Cl₂?",
                    opcoes: ["0", "+1", "−2", "+2"],
                    correta: 0,
                    explicacao: "Em uma substância simples, os átomos são do mesmo elemento e ninguém puxa elétrons de ninguém. Por isso o NOX é sempre zero."
                },
                {
                    pergunta: "Na maioria dos compostos, qual é o NOX do oxigênio?",
                    opcoes: ["+2", "−2", "0", "+6"],
                    correta: 1,
                    explicacao: "O oxigênio costuma ter NOX −2. A exceção mais famosa são os peróxidos, como a água oxigenada (H₂O₂), em que ele vale −1."
                },
                {
                    pergunta: "Na maioria dos compostos, qual é o NOX do hidrogênio?",
                    opcoes: ["+1", "−1", "0", "+2"],
                    correta: 0,
                    explicacao: "O hidrogênio costuma ter NOX +1. Ele só vale −1 quando está ligado a metais, nos hidretos metálicos (como o NaH)."
                },
                {
                    pergunta: "Em uma molécula neutra, como a H₂O, a soma de todos os NOX é:",
                    opcoes: ["Igual ao número de átomos", "Sempre negativa", "Zero", "Sempre +1"],
                    correta: 2,
                    explicacao: "Na água: 2 × (+1) + (−2) = 0. Em toda substância neutra, a soma dos NOX dá zero. Em um íon, a soma é igual à carga do íon."
                },
                {
                    pergunta: "Qual é o NOX do enxofre (S) no ácido sulfúrico, H₂SO₄?",
                    opcoes: ["+4", "−2", "+6", "+2"],
                    correta: 2,
                    explicacao: "Hidrogênios: 2 × (+1) = +2. Oxigênios: 4 × (−2) = −8. Para a soma dar zero: +2 + S − 8 = 0, então S = +6."
                },
                {
                    pergunta: "Qual é o NOX do sódio (Na) no sal de cozinha, NaCl?",
                    opcoes: ["+1", "−1", "0", "+2"],
                    correta: 0,
                    explicacao: "O sódio é um metal alcalino e sempre tem NOX +1 nos compostos. O cloro fica com −1, e a soma dá zero."
                },
                {
                    pergunta: "Qual é o NOX do carbono no gás carbônico, CO₂?",
                    opcoes: ["+4", "−4", "+2", "0"],
                    correta: 0,
                    explicacao: "Oxigênios: 2 × (−2) = −4. Para a soma dar zero, o carbono tem que ser +4."
                },
                {
                    pergunta: "Na água oxigenada (H₂O₂), qual é o NOX do oxigênio?",
                    opcoes: ["−1", "−2", "0", "+1"],
                    correta: 0,
                    explicacao: "É um peróxido: hidrogênios somam +2, então os 2 oxigênios somam −2, ou seja, −1 cada. É a exceção da regra do −2."
                }
            ]
        },
        {
            titulo: "REDOX no dia a dia",
            perguntas: [
                {
                    pergunta: "Por que uma maçã cortada fica escura depois de um tempo?",
                    opcoes: ["Por uma reação de oxidação com o oxigênio do ar", "Porque ela esfria", "Porque absorve a luz da cozinha", "Porque a faca solta tinta"],
                    correta: 0,
                    explicacao: "Ao cortar a maçã, substâncias dela entram em contato com o oxigênio do ar e oxidam, formando compostos escuros. Limão ajuda a evitar isso."
                },
                {
                    pergunta: "Por que portões e telhas de ferro são galvanizados (cobertos com zinco)?",
                    opcoes: ["Para ficarem mais pesados", "Porque o zinco oxida no lugar do ferro e evita a ferrugem", "Para conduzirem eletricidade", "Só para decorar"],
                    correta: 1,
                    explicacao: "O zinco perde elétrons com mais facilidade que o ferro. Ele oxida primeiro e protege o ferro: é o chamado metal de sacrifício."
                },
                {
                    pergunta: "Na fotossíntese, o que a planta faz com o gás carbônico (CO₂) e a água?",
                    opcoes: ["Não usa nenhum dos dois", "Reduz o CO₂ a glicose e oxida a água, liberando O₂", "Oxida o CO₂ e reduz o oxigênio", "Só guarda os dois na folha"],
                    correta: 1,
                    explicacao: "Com a energia da luz, a planta tira elétrons da água (que oxida e vira O₂) e usa esses elétrons para reduzir o CO₂ em glicose."
                },
                {
                    pergunta: "Na respiração celular, o que acontece com a glicose?",
                    opcoes: ["Ela é oxidada e libera energia para o corpo", "Ela é reduzida e guarda energia", "Ela não reage", "Ela vira sal"],
                    correta: 0,
                    explicacao: "Nossas células oxidam a glicose usando o oxigênio que respiramos. Essa reação REDOX libera a energia que usamos para viver."
                },
                {
                    pergunta: "Por que a água sanitária consegue tirar manchas da roupa?",
                    opcoes: ["Porque é um agente oxidante que quebra as moléculas coloridas", "Porque é um agente redutor", "Porque esfria o tecido", "Porque é só água com perfume"],
                    correta: 0,
                    explicacao: "O hipoclorito de sódio da água sanitária é um forte agente oxidante: ele tira elétrons das moléculas que dão cor à mancha e as destrói."
                },
                {
                    pergunta: "Por que pingar limão na maçã cortada evita que ela escureça?",
                    opcoes: ["A vitamina C do limão é antioxidante e reage com o oxigênio antes da fruta", "O limão esfria a fruta", "O limão pinta a fruta de branco", "O limão tira toda a água da fruta"],
                    correta: 0,
                    explicacao: "A vitamina C oxida no lugar das substâncias da maçã. Por isso ela é chamada de antioxidante."
                },
                {
                    pergunta: "O bafômetro antigo descobria se a pessoa bebeu porque o álcool:",
                    opcoes: ["Era oxidado e fazia um reagente mudar de cor", "Congelava dentro do aparelho", "Virava água pura", "Não reagia com nada"],
                    correta: 0,
                    explicacao: "O álcool do sopro era oxidado por um reagente laranja (dicromato), que reduzia e ficava verde. A mudança de cor mostrava o álcool."
                },
                {
                    pergunta: "Quando a gasolina queima no motor do carro, ela:",
                    opcoes: ["É oxidada pelo oxigênio do ar", "É reduzida pelo oxigênio", "Não participa de nenhuma reação", "Vira só água"],
                    correta: 0,
                    explicacao: "Toda combustão é uma reação REDOX: o combustível oxida e o oxigênio reduz, liberando energia."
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
        { id: "todas_missoes", nome: "Mestre REDOX", condicao: d => d.missoesConcluidas.length >= missoes.length }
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

    // Quem é do 4º semestre de Informática leva zoeira quando erra
    const eh4Info = () => !!dados.perfil && dados.perfil.curso === "info" && Number(dados.perfil.semestre) === 4;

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

    // ============================================
    // SORTEIO: cada vez que a missão abre, escolhe 5
    // perguntas do banco, muda a ordem delas e muda a
    // ordem das alternativas (a letra certa muda).
    // ============================================
    const PERGUNTAS_POR_RODADA = 5;

    function embaralhar(lista) {
        const copia = [...lista];
        for (let i = copia.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copia[i], copia[j]] = [copia[j], copia[i]];
        }
        return copia;
    }

    const perguntas = embaralhar(missoes[indice].perguntas)
        .slice(0, PERGUNTAS_POR_RODADA)
        .map((p) => {
            const ordem = embaralhar(p.opcoes.map((_, i) => i));
            return {
                ...p,
                opcoes: ordem.map((i) => p.opcoes[i]),
                correta: ordem.indexOf(p.correta)
            };
        });

    let atual = 0;
    let escolha = null;
    let respondeu = false;
    let acertos = 0;
    let xpGanho = 0;

    const jaConcluida = dados.missoesConcluidas.includes(indice);

    function salvar() {
        localStorage.setItem(CHAVE, JSON.stringify(dados));
        // avisa o js/nuvem.js para mandar para o banco de dados
        window.dispatchEvent(new Event("redox:salvo"));
    }

    // O ADM mudou seu perfil enquanto você jogava
    window.addEventListener("redox:atualizado", () => {
        dados = carregarDados();
        atualizarXP();
    });

    // O ADM removeu seu perfil
    window.addEventListener("redox:removido", () => {
        window.location.replace("../index.html");
    });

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
                `<strong>${eh4Info()
                    ? "🤡 Do 4º de Informática e errou isso? Burro(a) demais!"
                    : "💡 Vamos aprender!"}</strong>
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
