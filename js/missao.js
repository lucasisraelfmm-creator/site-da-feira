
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
                },
                {
                    pergunta: "Qual é a carga do nêutron?",
                    opcoes: ["Não tem carga (é neutro)", "Positiva", "Negativa", "Depende do átomo"],
                    correta: 0,
                    explicacao: "O nêutron não tem carga elétrica. Ele fica no núcleo junto com os prótons."
                },
                {
                    pergunta: "Em um átomo neutro, o número de elétrons é igual ao número de:",
                    opcoes: ["Prótons", "Nêutrons", "Núcleos", "Moléculas"],
                    correta: 0,
                    explicacao: "No átomo neutro, as cargas se anulam: tem a mesma quantidade de prótons (+) e de elétrons (−)."
                },
                {
                    pergunta: "O sódio (Na) tem 11 prótons. Quantos elétrons tem o átomo neutro de sódio?",
                    opcoes: ["11", "10", "12", "22"],
                    correta: 0,
                    explicacao: "Átomo neutro tem o mesmo número de prótons e elétrons: 11 prótons, 11 elétrons."
                },
                {
                    pergunta: "O sódio tem 11 prótons. Quantos elétrons tem o íon Na⁺?",
                    opcoes: ["10", "11", "12", "9"],
                    correta: 0,
                    explicacao: "A carga + mostra que o sódio perdeu 1 elétron: 11 − 1 = 10 elétrons."
                },
                {
                    pergunta: "O cloro tem 17 prótons. Quantos elétrons tem o íon Cl⁻?",
                    opcoes: ["18", "17", "16", "35"],
                    correta: 0,
                    explicacao: "A carga − mostra que o cloro ganhou 1 elétron: 17 + 1 = 18 elétrons."
                },
                {
                    pergunta: "O íon O²⁻ se formou porque o átomo de oxigênio:",
                    opcoes: ["Ganhou 2 elétrons", "Perdeu 2 elétrons", "Ganhou 2 prótons", "Perdeu 2 prótons"],
                    correta: 0,
                    explicacao: "Carga negativa vem de elétrons a mais. O oxigênio ganhou 2 elétrons e ficou com carga 2−."
                },
                {
                    pergunta: "O íon Al³⁺ se formou porque o átomo de alumínio:",
                    opcoes: ["Perdeu 3 elétrons", "Ganhou 3 elétrons", "Ganhou 3 prótons", "Perdeu 3 nêutrons"],
                    correta: 0,
                    explicacao: "Ao perder 3 elétrons (negativos), sobram 3 prótons a mais e o alumínio fica com carga 3+."
                },
                {
                    pergunta: "Quais elétrons costumam participar das reações químicas?",
                    opcoes: ["Os da camada mais externa (camada de valência)", "Os que ficam dentro do núcleo", "Os da camada mais interna", "Nenhum, elétrons não participam"],
                    correta: 0,
                    explicacao: "Os elétrons da camada de valência são os mais afastados do núcleo, por isso são os que o átomo perde, ganha ou compartilha."
                },
                {
                    pergunta: "Como se chama um átomo que ganhou ou perdeu elétrons?",
                    opcoes: ["Íon", "Isótopo", "Molécula", "Nêutron"],
                    correta: 0,
                    explicacao: "Átomo com carga elétrica é um íon: cátion (+) se perdeu elétrons e ânion (−) se ganhou."
                },
                {
                    pergunta: "Comparando com o próton, o elétron é:",
                    opcoes: ["Muito mais leve", "Muito mais pesado", "Do mesmo tamanho e massa", "Mais pesado que o núcleo inteiro"],
                    correta: 0,
                    explicacao: "O elétron tem massa cerca de 1.836 vezes menor que a do próton. Quase toda a massa do átomo fica no núcleo."
                },
                {
                    pergunta: "Metais como o sódio e o magnésio costumam:",
                    opcoes: ["Perder elétrons e formar cátions", "Ganhar elétrons e formar ânions", "Nunca formar íons", "Ganhar prótons"],
                    correta: 0,
                    explicacao: "Os metais têm poucos elétrons na última camada e tendem a perdê-los, virando íons positivos."
                },
                {
                    pergunta: "Não metais como o cloro e o oxigênio costumam:",
                    opcoes: ["Ganhar elétrons e formar ânions", "Perder elétrons e formar cátions", "Perder prótons", "Virar gases nobres"],
                    correta: 0,
                    explicacao: "Os não metais têm a última camada quase cheia e tendem a ganhar elétrons, virando íons negativos."
                },
                {
                    pergunta: "Quem descobriu o elétron, em 1897?",
                    opcoes: ["J. J. Thomson", "Isaac Newton", "Albert Einstein", "Charles Darwin"],
                    correta: 0,
                    explicacao: "O físico inglês J. J. Thomson descobriu o elétron estudando raios em tubos de vidro, em 1897."
                },
                {
                    pergunta: "O número atômico (Z) de um elemento indica o número de:",
                    opcoes: ["Prótons no núcleo", "Nêutrons no núcleo", "Moléculas", "Ligações químicas"],
                    correta: 0,
                    explicacao: "O número atômico é a quantidade de prótons. É ele que define qual elemento é o átomo."
                },
                {
                    pergunta: "O magnésio tem 12 prótons. Quantos elétrons tem o íon Mg²⁺?",
                    opcoes: ["10", "12", "14", "2"],
                    correta: 0,
                    explicacao: "A carga 2+ mostra que o magnésio perdeu 2 elétrons: 12 − 2 = 10."
                },
                {
                    pergunta: "O enxofre tem 16 prótons. Quantos elétrons tem o íon S²⁻?",
                    opcoes: ["18", "16", "14", "32"],
                    correta: 0,
                    explicacao: "A carga 2− mostra que o enxofre ganhou 2 elétrons: 16 + 2 = 18."
                },
                {
                    pergunta: "Como se chama um íon com carga negativa?",
                    opcoes: ["Ânion", "Cátion", "Próton", "Isótopo"],
                    correta: 0,
                    explicacao: "Ânion é o íon negativo, formado quando o átomo ganha elétrons. O positivo se chama cátion."
                },
                {
                    pergunta: "Os gases nobres (como hélio e neônio) quase não reagem porque:",
                    opcoes: ["Têm a camada de valência completa e não precisam ganhar nem perder elétrons", "Não têm elétrons", "São muito pesados", "Só existem no espaço"],
                    correta: 0,
                    explicacao: "Com a última camada completa, os gases nobres já são estáveis e quase não trocam elétrons."
                },
                {
                    pergunta: "Na formação do sal de cozinha (NaCl), o que acontece?",
                    opcoes: ["O sódio transfere um elétron para o cloro", "O cloro transfere um elétron para o sódio", "Os dois perdem elétrons", "Nenhum elétron se move"],
                    correta: 0,
                    explicacao: "O sódio perde 1 elétron (vira Na⁺) e o cloro ganha esse elétron (vira Cl⁻). É uma ligação iônica."
                },
                {
                    pergunta: "A corrente elétrica num fio de metal é formada pelo movimento de:",
                    opcoes: ["Elétrons", "Prótons", "Nêutrons", "Núcleos"],
                    correta: 0,
                    explicacao: "Nos metais, alguns elétrons ficam livres e andam pelo fio. Esse fluxo de elétrons é a corrente elétrica."
                },
                {
                    pergunta: "Quantos elétrons cabem, no máximo, na primeira camada (camada K) de um átomo?",
                    opcoes: ["2", "8", "18", "32"],
                    correta: 0,
                    explicacao: "A camada K, a mais próxima do núcleo, comporta no máximo 2 elétrons."
                },
                {
                    pergunta: "O ferro forma os íons Fe²⁺ e Fe³⁺. Qual deles perdeu mais elétrons?",
                    opcoes: ["Fe³⁺", "Fe²⁺", "Os dois perderam igual", "Nenhum perdeu elétrons"],
                    correta: 0,
                    explicacao: "O Fe³⁺ perdeu 3 elétrons e o Fe²⁺ perdeu 2. Quanto maior a carga positiva, mais elétrons saíram."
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
                },
                {
                    pergunta: "Na semirreação Na → Na⁺ + e⁻, quantos elétrons o sódio perdeu?",
                    opcoes: ["1", "2", "0", "11"],
                    correta: 0,
                    explicacao: "Aparece 1 e⁻ do lado dos produtos: o sódio perdeu 1 elétron e oxidou."
                },
                {
                    pergunta: "Na semirreação Al → Al³⁺ + 3e⁻, o NOX do alumínio vai de:",
                    opcoes: ["0 para +3", "+3 para 0", "0 para −3", "−3 para 0"],
                    correta: 0,
                    explicacao: "O alumínio metálico tem NOX 0 e o íon Al³⁺ tem NOX +3. O NOX subiu: é oxidação."
                },
                {
                    pergunta: "Qual destas semirreações mostra uma OXIDAÇÃO?",
                    opcoes: ["Cu → Cu²⁺ + 2e⁻", "Cu²⁺ + 2e⁻ → Cu", "Cl₂ + 2e⁻ → 2Cl⁻", "Ag⁺ + e⁻ → Ag"],
                    correta: 0,
                    explicacao: "Na oxidação os elétrons saem da espécie, por isso aparecem depois da seta: Cu → Cu²⁺ + 2e⁻."
                },
                {
                    pergunta: "Na semirreação 2Cl⁻ → Cl₂ + 2e⁻, o cloro:",
                    opcoes: ["Oxidou: o NOX foi de −1 para 0", "Reduziu: o NOX foi de 0 para −1", "Não mudou de NOX", "Ganhou elétrons"],
                    correta: 0,
                    explicacao: "O Cl⁻ perdeu elétrons e virou Cl₂. O NOX subiu de −1 para 0: oxidação."
                },
                {
                    pergunta: "O que o ferro precisa para enferrujar?",
                    opcoes: ["Oxigênio e água (umidade)", "Só luz do sol", "Só calor", "Apenas areia"],
                    correta: 0,
                    explicacao: "A ferrugem se forma quando o ferro reage com o oxigênio na presença de água. Em lugar seco ela demora muito mais."
                },
                {
                    pergunta: "Por que pintar um portão de ferro ajuda a evitar a ferrugem?",
                    opcoes: ["A tinta impede o contato do ferro com o oxigênio e a umidade", "A tinta transforma o ferro em ouro", "A tinta deixa o ferro mais pesado", "A tinta tira os elétrons do ferro"],
                    correta: 0,
                    explicacao: "A tinta funciona como uma barreira: sem contato com oxigênio e água, o ferro quase não oxida."
                },
                {
                    pergunta: "Quando uma vela queima, a parafina:",
                    opcoes: ["Sofre oxidação, reagindo com o oxigênio do ar", "Sofre redução", "Não reage, só derrete", "Ganha elétrons do pavio"],
                    correta: 0,
                    explicacao: "A queima (combustão) é uma reação REDOX: o combustível oxida e o oxigênio é reduzido, liberando calor e luz."
                },
                {
                    pergunta: "Estátuas de cobre, como a Estátua da Liberdade, ficam esverdeadas com o tempo porque:",
                    opcoes: ["O cobre oxida e forma uma camada verde (pátina)", "Crescem plantas no metal", "A chuva deixa tinta verde", "O cobre vira ferro"],
                    correta: 0,
                    explicacao: "O cobre reage com o oxigênio, a água e o gás carbônico do ar e forma uma camada verde que protege o metal por baixo."
                },
                {
                    pergunta: "Na oxidação, os elétrons perdidos:",
                    opcoes: ["Vão para outra espécie, que sofre redução", "Somem", "Viram prótons", "Ficam presos no núcleo"],
                    correta: 0,
                    explicacao: "Elétrons não somem: quem oxida entrega os elétrons para quem reduz. Por isso oxidação e redução andam juntas."
                },
                {
                    pergunta: "Qual semirreação mostra corretamente a oxidação do magnésio?",
                    opcoes: ["Mg → Mg²⁺ + 2e⁻", "Mg + 2e⁻ → Mg²⁺", "Mg → Mg²⁻ + 2e⁻", "Mg²⁺ → Mg + 2e⁻"],
                    correta: 0,
                    explicacao: "O magnésio perde 2 elétrons e vira Mg²⁺. Os elétrons perdidos aparecem do lado dos produtos."
                },
                {
                    pergunta: "Se o NOX de um elemento vai de −2 para 0, ele:",
                    opcoes: ["Oxidou", "Reduziu", "Não sofreu REDOX", "Virou um ânion"],
                    correta: 0,
                    explicacao: "O NOX subiu (de −2 para 0), então o elemento perdeu elétrons: oxidação."
                },
                {
                    pergunta: "O lítio (Li) vira o íon Li⁺. O que aconteceu?",
                    opcoes: ["O lítio perdeu 1 elétron e oxidou", "O lítio ganhou 1 elétron e reduziu", "O lítio ganhou 1 próton", "Nada, é a mesma coisa"],
                    correta: 0,
                    explicacao: "Li → Li⁺ + e⁻. Perder elétron é oxidação, e o NOX vai de 0 para +1."
                },
                {
                    pergunta: "Na semirreação Fe → Fe²⁺ + 2e⁻, o ferro:",
                    opcoes: ["Perdeu 2 elétrons e oxidou", "Ganhou 2 elétrons e reduziu", "Ganhou 2 prótons", "Não mudou"],
                    correta: 0,
                    explicacao: "Os 2 elétrons aparecem depois da seta: o ferro perdeu elétrons. O NOX foi de 0 para +2."
                },
                {
                    pergunta: "Na semirreação 2O²⁻ → O₂ + 4e⁻, o NOX do oxigênio vai de:",
                    opcoes: ["−2 para 0", "0 para −2", "+2 para 0", "−2 para −4"],
                    correta: 0,
                    explicacao: "O O²⁻ tem NOX −2 e o O₂ (substância simples) tem NOX 0. O NOX subiu: o oxigênio oxidou."
                },
                {
                    pergunta: "Qual destes processos NÃO é uma oxidação?",
                    opcoes: ["Gelo derretendo", "Ferro enferrujando", "Papel queimando", "Maçã cortada escurecendo"],
                    correta: 0,
                    explicacao: "Gelo derretendo é só mudança de estado físico: a água continua sendo água. Os outros são reações de oxidação."
                },
                {
                    pergunta: "A palavra \"oxidação\" vem do nome de qual elemento?",
                    opcoes: ["Oxigênio", "Ósmio", "Ouro", "Hidrogênio"],
                    correta: 0,
                    explicacao: "No começo, \"oxidação\" era só reagir com oxigênio. Hoje o nome vale para qualquer perda de elétrons."
                },
                {
                    pergunta: "Oxidação só acontece quando tem oxigênio?",
                    opcoes: ["Não, qualquer perda de elétrons é oxidação", "Sim, sempre precisa de oxigênio", "Só acontece com metais", "Só acontece dentro da água"],
                    correta: 0,
                    explicacao: "Exemplo sem oxigênio: Na + Cl → NaCl. O sódio perde elétron para o cloro e oxida."
                },
                {
                    pergunta: "Por que a palha de aço enferruja mais rápido que um prego?",
                    opcoes: ["Os fios finos têm muito mais superfície em contato com o ar e a umidade", "Ela é feita de ouro", "Ela é mais pesada", "Ela não tem ferro"],
                    correta: 0,
                    explicacao: "Quanto maior a superfície exposta, mais ferro fica em contato com oxigênio e água, e mais rápido ele oxida."
                },
                {
                    pergunta: "Na reação 4Fe + 3O₂ → 2Fe₂O₃, o NOX do ferro vai de:",
                    opcoes: ["0 para +3", "+3 para 0", "0 para +2", "+2 para +3"],
                    correta: 0,
                    explicacao: "O ferro metálico tem NOX 0 e no Fe₂O₃ tem +3. Ele perdeu 3 elétrons por átomo: oxidação."
                },
                {
                    pergunta: "O alumínio não se desfaz de ferrugem como o ferro porque:",
                    opcoes: ["Forma uma camada fina de óxido que protege o metal por baixo", "Nunca oxida", "Já vem pintado de fábrica", "É um gás"],
                    correta: 0,
                    explicacao: "O alumínio oxida, mas a camada de Al₂O₃ fica grudada e bem fechada, protegendo o resto do metal."
                },
                {
                    pergunta: "Quando um metal oxida, ele geralmente vira:",
                    opcoes: ["Um íon positivo (cátion)", "Um íon negativo (ânion)", "Um gás nobre", "Um nêutron"],
                    correta: 0,
                    explicacao: "O metal perde elétrons, fica com mais prótons que elétrons e vira cátion."
                },
                {
                    pergunta: "Na semirreação Sn²⁺ → Sn⁴⁺ + 2e⁻, o estanho:",
                    opcoes: ["Oxidou: o NOX foi de +2 para +4", "Reduziu: o NOX foi de +4 para +2", "Ganhou 2 elétrons", "Não mudou"],
                    correta: 0,
                    explicacao: "Um íon também pode oxidar: o Sn²⁺ perde mais 2 elétrons e vira Sn⁴⁺."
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
                },
                {
                    pergunta: "Qual destas semirreações mostra uma REDUÇÃO?",
                    opcoes: ["Fe³⁺ + e⁻ → Fe²⁺", "Fe²⁺ → Fe³⁺ + e⁻", "Zn → Zn²⁺ + 2e⁻", "Na → Na⁺ + e⁻"],
                    correta: 0,
                    explicacao: "Na redução a espécie recebe elétrons, por isso eles aparecem antes da seta. O NOX do ferro cai de +3 para +2."
                },
                {
                    pergunta: "Na semirreação Cl₂ + 2e⁻ → 2Cl⁻, o NOX do cloro vai de:",
                    opcoes: ["0 para −1", "−1 para 0", "0 para +1", "+1 para −1"],
                    correta: 0,
                    explicacao: "O Cl₂ é substância simples (NOX 0). Cada cloro ganha 1 elétron e vira Cl⁻ (NOX −1)."
                },
                {
                    pergunta: "Na semirreação Au³⁺ + 3e⁻ → Au, quantos elétrons cada íon de ouro recebeu?",
                    opcoes: ["3", "1", "2", "0"],
                    correta: 0,
                    explicacao: "O Au³⁺ recebe 3 elétrons e vira ouro metálico (NOX 0)."
                },
                {
                    pergunta: "Na reação Fe + Cu²⁺ → Fe²⁺ + Cu, quem é o agente oxidante?",
                    opcoes: ["Cu²⁺", "Fe", "Fe²⁺", "Cu"],
                    correta: 0,
                    explicacao: "O Cu²⁺ recebe os elétrons do ferro e reduz. Quem reduz é o agente oxidante, porque faz o outro oxidar."
                },
                {
                    pergunta: "Na reação Mg + 2H⁺ → Mg²⁺ + H₂, quem sofre redução?",
                    opcoes: ["O H⁺, que vira H₂", "O Mg, que vira Mg²⁺", "Ninguém", "O Mg²⁺"],
                    correta: 0,
                    explicacao: "O H⁺ (NOX +1) recebe elétrons e vira H₂ (NOX 0). O magnésio é quem oxida."
                },
                {
                    pergunta: "Um prego de ferro numa solução azul de sulfato de cobre fica coberto por uma camada avermelhada. Essa camada é:",
                    opcoes: ["Cobre metálico, formado pela redução do Cu²⁺", "Ferrugem", "Tinta", "Zinco"],
                    correta: 0,
                    explicacao: "O ferro entrega elétrons para o Cu²⁺, que reduz e vira cobre metálico (avermelhado) sobre o prego."
                },
                {
                    pergunta: "Nessa mesma experiência, por que o azul da solução fica mais fraco?",
                    opcoes: ["Os íons Cu²⁺, que dão a cor azul, estão virando cobre metálico", "O ferro é azul", "A água evapora", "Os elétrons são azuis"],
                    correta: 0,
                    explicacao: "A cor azul vem dos íons Cu²⁺. Conforme eles reduzem a cobre, sobra menos Cu²⁺ e o azul enfraquece."
                },
                {
                    pergunta: "Na siderurgia, o ferro é obtido do minério Fe₂O₃. O que acontece com o ferro?",
                    opcoes: ["É reduzido: o NOX vai de +3 para 0", "É oxidado: o NOX vai de 0 para +3", "Não muda de NOX", "Perde prótons"],
                    correta: 0,
                    explicacao: "No Fe₂O₃ o ferro tem NOX +3. Para virar ferro metálico (NOX 0) ele precisa receber elétrons: redução."
                },
                {
                    pergunta: "Em uma semirreação de redução, os elétrons aparecem:",
                    opcoes: ["Do lado dos reagentes (antes da seta)", "Do lado dos produtos (depois da seta)", "Não aparecem", "Dos dois lados igualmente"],
                    correta: 0,
                    explicacao: "Na redução a espécie recebe elétrons, então eles entram como reagentes. Exemplo: Cu²⁺ + 2e⁻ → Cu."
                },
                {
                    pergunta: "Para cada elétron que uma espécie perde numa reação REDOX, outra espécie:",
                    opcoes: ["Ganha esse elétron", "Perde outro elétron", "Ganha um próton", "Não acontece nada"],
                    correta: 0,
                    explicacao: "O número de elétrons perdidos na oxidação é igual ao número de elétrons ganhos na redução."
                },
                {
                    pergunta: "Se o NOX do manganês vai de +7 para +2, quantos elétrons cada átomo ganhou?",
                    opcoes: ["5", "7", "2", "9"],
                    correta: 0,
                    explicacao: "O NOX caiu 5 unidades (de +7 para +2), então cada manganês recebeu 5 elétrons."
                },
                {
                    pergunta: "Prata escurecida pode voltar a brilhar com papel-alumínio, água quente e sal. O que acontece com a prata?",
                    opcoes: ["Ela é reduzida de volta a prata metálica", "Ela é oxidada ainda mais", "Ela derrete", "Ela vira alumínio"],
                    correta: 0,
                    explicacao: "O escurecido é sulfeto de prata. O alumínio entrega elétrons e a prata volta a ser metal: o alumínio oxida e a prata reduz."
                },
                {
                    pergunta: "Na semirreação O₂ + 4e⁻ → 2O²⁻, o oxigênio:",
                    opcoes: ["Reduziu: o NOX foi de 0 para −2", "Oxidou: o NOX foi de 0 para +2", "Perdeu elétrons", "Não mudou"],
                    correta: 0,
                    explicacao: "O O₂ recebe elétrons, por isso eles aparecem antes da seta. O NOX cai de 0 para −2: redução."
                },
                {
                    pergunta: "Na reação 2Na + Cl₂ → 2NaCl, quem é o agente redutor?",
                    opcoes: ["Na", "Cl₂", "NaCl", "Nenhum"],
                    correta: 0,
                    explicacao: "O sódio perde elétrons (oxida) e faz o cloro reduzir. Quem oxida é o agente redutor."
                },
                {
                    pergunta: "Na reação CuO + H₂ → Cu + H₂O, o cobre:",
                    opcoes: ["Reduziu: o NOX foi de +2 para 0", "Oxidou: o NOX foi de 0 para +2", "Não mudou de NOX", "Virou hidrogênio"],
                    correta: 0,
                    explicacao: "No CuO o cobre tem +2. Ele recebe elétrons do hidrogênio e vira cobre metálico (0)."
                },
                {
                    pergunta: "Um jeito fácil de lembrar: na REDUÇÃO, o NOX:",
                    opcoes: ["Diminui (reduz)", "Aumenta", "Fica igual", "Vira sempre zero"],
                    correta: 0,
                    explicacao: "Ganhar elétrons (negativos) faz o NOX diminuir. Redução = o NOX reduz."
                },
                {
                    pergunta: "Um fio de cobre numa solução de nitrato de prata (AgNO₃) fica coberto de cristais brilhantes. Eles são:",
                    opcoes: ["Prata metálica, formada pela redução do Ag⁺", "Ferrugem", "Sal de cozinha", "Gelo"],
                    correta: 0,
                    explicacao: "O cobre entrega elétrons aos íons Ag⁺, que reduzem e viram prata metálica sobre o fio."
                },
                {
                    pergunta: "Por que o cobre consegue reduzir o Ag⁺, mas a prata não consegue reduzir o Cu²⁺?",
                    opcoes: ["O cobre perde elétrons com mais facilidade que a prata", "A prata é mais leve", "O cobre é mais caro", "Os dois reagem igual"],
                    correta: 0,
                    explicacao: "O cobre é mais reativo que a prata. Por isso ele cede elétrons para o Ag⁺, e não o contrário."
                },
                {
                    pergunta: "Na reação Zn + 2Ag⁺ → Zn²⁺ + 2Ag, quantos elétrons o zinco entrega no total?",
                    opcoes: ["2", "1", "4", "0"],
                    correta: 0,
                    explicacao: "O zinco vira Zn²⁺, então perde 2 elétrons. Cada Ag⁺ recebe 1, e por isso são 2 íons de prata."
                },
                {
                    pergunta: "O agente oxidante é a espécie que:",
                    opcoes: ["Recebe elétrons e sofre redução", "Perde elétrons e sofre oxidação", "Não participa da reação", "Só existe em pilhas"],
                    correta: 0,
                    explicacao: "O oxidante \"rouba\" elétrons do outro, fazendo ele oxidar. Ao receber esses elétrons, o próprio oxidante reduz."
                },
                {
                    pergunta: "Nas fotos antigas de filme, a imagem aparecia porque os íons de prata (Ag⁺):",
                    opcoes: ["Eram reduzidos a prata metálica, que é escura", "Eram oxidados a Ag²⁺", "Viravam ouro", "Evaporavam"],
                    correta: 0,
                    explicacao: "A luz e o revelador faziam o Ag⁺ receber elétrons e virar prata metálica em grãos escuros, formando a imagem."
                },
                {
                    pergunta: "Se o NOX do nitrogênio vai de +5 para +2, ele:",
                    opcoes: ["Reduziu, ganhando 3 elétrons", "Oxidou, perdendo 3 elétrons", "Reduziu, ganhando 7 elétrons", "Não sofreu REDOX"],
                    correta: 0,
                    explicacao: "O NOX caiu 3 unidades (de +5 para +2), então cada nitrogênio recebeu 3 elétrons."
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
                },
                {
                    pergunta: "Na pilha de Daniell (zinco e cobre), qual metal é o ânodo?",
                    opcoes: ["Zinco", "Cobre", "Prata", "Ferro"],
                    correta: 0,
                    explicacao: "O zinco perde elétrons com mais facilidade que o cobre. Ele oxida, então é o ânodo (polo negativo)."
                },
                {
                    pergunta: "Qual é a função da ponte salina em uma pilha?",
                    opcoes: ["Equilibrar as cargas das soluções e fechar o circuito", "Levar os elétrons de uma placa para a outra", "Deixar a solução mais azul", "Esquentar a pilha"],
                    correta: 0,
                    explicacao: "Pela ponte passam íons, não elétrons. Eles evitam que as cargas se acumulem, e assim a corrente continua."
                },
                {
                    pergunta: "Na pilha de Daniell, a placa de zinco deve ficar mergulhada em:",
                    opcoes: ["Solução de ZnSO₄ (sulfato de zinco)", "Solução de CuSO₄ (sulfato de cobre)", "Óleo", "Nada, fica fora da solução"],
                    correta: 0,
                    explicacao: "Cada metal fica na solução do próprio íon: zinco em ZnSO₄ e cobre em CuSO₄."
                },
                {
                    pergunta: "O que acontece se a ponte salina for retirada de uma pilha funcionando?",
                    opcoes: ["A corrente para e a lâmpada apaga", "A lâmpada brilha mais forte", "A pilha passa a gerar 220 V", "Nada muda"],
                    correta: 0,
                    explicacao: "Sem a ponte, as cargas se acumulam nas soluções, o circuito fica aberto e os elétrons param de andar pelo fio."
                },
                {
                    pergunta: "Qual é a tensão aproximada da pilha de Daniell (zinco e cobre)?",
                    opcoes: ["1,10 V", "220 V", "12 V", "0 V"],
                    correta: 0,
                    explicacao: "A diferença de potencial entre o cobre (+0,34 V) e o zinco (−0,76 V) é cerca de 1,10 V."
                },
                {
                    pergunta: "Numa ponte salina de KNO₃, para onde vão os íons K⁺?",
                    opcoes: ["Para o lado do cobre (cátodo)", "Para o lado do zinco (ânodo)", "Ficam parados", "Vão para o fio"],
                    correta: 0,
                    explicacao: "No cátodo o Cu²⁺ é consumido e sobram cargas negativas. Os K⁺ vão para lá equilibrar, e os NO₃⁻ vão para o lado do zinco."
                },
                {
                    pergunta: "Com a pilha de Daniell funcionando, a placa de zinco:",
                    opcoes: ["Fica mais fina, porque é gasta", "Fica mais grossa", "Vira cobre", "Não muda nada"],
                    correta: 0,
                    explicacao: "O zinco metálico oxida e vira Zn²⁺, que vai para a solução. Por isso a placa vai sendo corroída."
                },
                {
                    pergunta: "Com a pilha de Daniell funcionando, a placa de cobre:",
                    opcoes: ["Fica mais grossa, porque recebe cobre", "Fica mais fina", "Vira zinco", "Dissolve na água"],
                    correta: 0,
                    explicacao: "Os íons Cu²⁺ da solução recebem elétrons e viram cobre metálico, que gruda na placa."
                },
                {
                    pergunta: "Qual é o polo negativo (−) de uma pilha?",
                    opcoes: ["O ânodo, onde ocorre a oxidação", "O cátodo, onde ocorre a redução", "A ponte salina", "A lâmpada"],
                    correta: 0,
                    explicacao: "É no ânodo que os elétrons são liberados, por isso ele é o polo negativo da pilha."
                },
                {
                    pergunta: "O que é eletrólise?",
                    opcoes: ["Usar energia elétrica para provocar uma reação REDOX que não acontece sozinha", "Uma pilha que gera energia sozinha", "Um tipo de ferrugem", "Um jeito de medir o NOX"],
                    correta: 0,
                    explicacao: "Na pilha a reação gera eletricidade. Na eletrólise é o contrário: a eletricidade força a reação a acontecer."
                },
                {
                    pergunta: "Cromar ou dourar uma peça (galvanoplastia) serve para:",
                    opcoes: ["Cobrir a peça com uma camada fina de metal", "Tirar a cor da peça", "Derreter a peça", "Transformar a peça em plástico"],
                    correta: 0,
                    explicacao: "Na galvanoplastia, os íons do metal são reduzidos sobre a peça e formam uma camada que protege e deixa bonito."
                },
                {
                    pergunta: "O alumínio é produzido a partir da bauxita usando:",
                    opcoes: ["Eletrólise, que gasta muita energia elétrica", "Só fogo de lenha", "Fotossíntese", "Ímãs"],
                    correta: 0,
                    explicacao: "Os íons Al³⁺ da bauxita são reduzidos a alumínio metálico por eletrólise. Por isso reciclar latinhas economiza muita energia."
                },
                {
                    pergunta: "Na pilha de Daniell, a placa de cobre deve ficar mergulhada em:",
                    opcoes: ["Solução de CuSO₄ (sulfato de cobre)", "Solução de ZnSO₄ (sulfato de zinco)", "Óleo", "Álcool"],
                    correta: 0,
                    explicacao: "O cobre fica na solução do próprio íon, o Cu²⁺. É ali que os íons recebem elétrons e viram cobre."
                },
                {
                    pergunta: "Por que a placa de zinco não pode ficar na solução de CuSO₄ numa pilha?",
                    opcoes: ["Ele reagiria direto com o Cu²⁺ e os elétrons não passariam pelo fio", "Ele derreteria", "Ele viraria prata", "Nada aconteceria"],
                    correta: 0,
                    explicacao: "Se o zinco encosta no Cu²⁺, a troca de elétrons acontece ali mesmo, sem passar pelo fio. A energia vira só calor."
                },
                {
                    pergunta: "Na pilha de Daniell, por que a solução de CuSO₄ fica mais clara com o tempo?",
                    opcoes: ["Os íons Cu²⁺ estão sendo reduzidos a cobre metálico", "O zinco tinge a água", "A água evapora", "A ponte salina tira a cor"],
                    correta: 0,
                    explicacao: "A cor azul vem do Cu²⁺. Conforme ele vira cobre na placa, sobra menos íon na solução."
                },
                {
                    pergunta: "O que fica dentro de uma ponte salina?",
                    opcoes: ["Uma solução de sal, como KNO₃ ou KCl", "Só água pura", "Óleo", "Um fio de cobre"],
                    correta: 0,
                    explicacao: "A ponte tem um sal dissolvido (muitas vezes em gel) que fornece íons para equilibrar as cargas."
                },
                {
                    pergunta: "Como se chama a pilha com dois metais em soluções separadas, ligados por fio e ponte salina?",
                    opcoes: ["Pilha galvânica (ou voltaica)", "Pilha solar", "Gerador eólico", "Ímã"],
                    correta: 0,
                    explicacao: "A pilha galvânica transforma a energia de uma reação REDOX espontânea em energia elétrica."
                },
                {
                    pergunta: "Quem inventou a primeira pilha elétrica, em 1800?",
                    opcoes: ["Alessandro Volta", "Thomas Edison", "Marie Curie", "Isaac Newton"],
                    correta: 0,
                    explicacao: "O italiano Alessandro Volta empilhou discos de zinco e cobre separados por pano molhado em salmoura. Por isso o nome \"pilha\"."
                },
                {
                    pergunta: "A unidade volt (V), que mede a tensão de uma pilha, homenageia:",
                    opcoes: ["Alessandro Volta", "James Watt", "André-Marie Ampère", "Galileu Galilei"],
                    correta: 0,
                    explicacao: "O volt leva o nome de Volta, o inventor da pilha."
                },
                {
                    pergunta: "A bateria do carro recarrega quando o motor está ligado porque:",
                    opcoes: ["A energia do motor faz a reação REDOX andar ao contrário", "A bateria recebe gasolina", "O chumbo vira lítio", "Ela não recarrega"],
                    correta: 0,
                    explicacao: "O alternador manda corrente para a bateria e força a reação ao contrário, refazendo os reagentes."
                },
                {
                    pergunta: "Na eletrólise da água, que gases são produzidos?",
                    opcoes: ["Hidrogênio (H₂) e oxigênio (O₂)", "Gás carbônico e nitrogênio", "Só vapor de água", "Cloro e hélio"],
                    correta: 0,
                    explicacao: "A corrente elétrica separa a água: o hidrogênio reduz e forma H₂, e o oxigênio oxida e forma O₂."
                },
                {
                    pergunta: "Uma célula a combustível de hidrogênio, usada em alguns ônibus, gera eletricidade e solta:",
                    opcoes: ["Água", "Fumaça preta", "Gás carbônico", "Gasolina"],
                    correta: 0,
                    explicacao: "O H₂ oxida e o O₂ reduz, formando água. Por isso é considerada uma energia limpa."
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
                },
                {
                    pergunta: "Qual é o NOX do nitrogênio no ácido nítrico, HNO₃?",
                    opcoes: ["+5", "+3", "−3", "+6"],
                    correta: 0,
                    explicacao: "H = +1 e O = −2 (3 × −2 = −6). Para a soma dar zero: +1 + N − 6 = 0, então N = +5."
                },
                {
                    pergunta: "Qual é o NOX do carbono no metano, CH₄?",
                    opcoes: ["−4", "+4", "0", "+2"],
                    correta: 0,
                    explicacao: "Cada H vale +1 (4 × +1 = +4). Para a soma dar zero, o carbono tem NOX −4."
                },
                {
                    pergunta: "Qual é o NOX do ferro no Fe₂O₃ (ferrugem)?",
                    opcoes: ["+3", "+2", "+6", "−3"],
                    correta: 0,
                    explicacao: "3 oxigênios × −2 = −6. Os 2 ferros somam +6, então cada ferro tem NOX +3."
                },
                {
                    pergunta: "Qual é o NOX do manganês no permanganato de potássio, KMnO₄?",
                    opcoes: ["+7", "+4", "+2", "−1"],
                    correta: 0,
                    explicacao: "K = +1 e O = −2 (4 × −2 = −8). +1 + Mn − 8 = 0, então Mn = +7."
                },
                {
                    pergunta: "Qual é o NOX do cloro no hipoclorito de sódio, NaClO (água sanitária)?",
                    opcoes: ["+1", "−1", "0", "+3"],
                    correta: 0,
                    explicacao: "Na = +1 e O = −2. +1 + Cl − 2 = 0, então Cl = +1."
                },
                {
                    pergunta: "Qual é o NOX do enxofre no H₂S?",
                    opcoes: ["−2", "+2", "+6", "0"],
                    correta: 0,
                    explicacao: "Os 2 hidrogênios somam +2. Para a soma dar zero, o enxofre tem NOX −2."
                },
                {
                    pergunta: "Qual é o NOX do cromo no dicromato de potássio, K₂Cr₂O₇?",
                    opcoes: ["+6", "+7", "+3", "+12"],
                    correta: 0,
                    explicacao: "K: 2 × +1 = +2. O: 7 × −2 = −14. Os 2 cromos somam +12, então cada cromo tem +6."
                },
                {
                    pergunta: "Em um íon como o SO₄²⁻, a soma de todos os NOX é igual a:",
                    opcoes: ["A carga do íon (−2)", "Zero", "+2", "Sempre −1"],
                    correta: 0,
                    explicacao: "Em molécula neutra a soma é zero. Em íon, a soma dos NOX é igual à carga do íon."
                },
                {
                    pergunta: "Qual é o NOX do enxofre no íon sulfato, SO₄²⁻?",
                    opcoes: ["+6", "+4", "−2", "+8"],
                    correta: 0,
                    explicacao: "4 oxigênios × −2 = −8. S − 8 = −2 (a carga do íon), então S = +6."
                },
                {
                    pergunta: "Qual é o NOX do nitrogênio na amônia, NH₃?",
                    opcoes: ["−3", "+3", "0", "+5"],
                    correta: 0,
                    explicacao: "Os 3 hidrogênios somam +3. Para a soma dar zero, o nitrogênio tem NOX −3."
                },
                {
                    pergunta: "Qual é o NOX do potássio (K) e do sódio (Na) nos compostos?",
                    opcoes: ["+1", "+2", "−1", "0"],
                    correta: 0,
                    explicacao: "Os metais alcalinos (família 1) sempre têm NOX +1 nos compostos."
                },
                {
                    pergunta: "Na reação Zn + 2HCl → ZnCl₂ + H₂, o NOX do hidrogênio vai de:",
                    opcoes: ["+1 para 0", "0 para +1", "−1 para 0", "+1 para +2"],
                    correta: 0,
                    explicacao: "No HCl o hidrogênio tem +1. No H₂ (substância simples) tem 0. O NOX caiu: o hidrogênio reduziu."
                },
                {
                    pergunta: "Qual é o NOX do carbono no monóxido de carbono, CO?",
                    opcoes: ["+2", "+4", "−2", "0"],
                    correta: 0,
                    explicacao: "O oxigênio vale −2. Para a soma dar zero, o carbono tem NOX +2."
                },
                {
                    pergunta: "Qual é o NOX do fósforo no ácido fosfórico, H₃PO₄?",
                    opcoes: ["+5", "+3", "−3", "+8"],
                    correta: 0,
                    explicacao: "H: 3 × +1 = +3. O: 4 × −2 = −8. +3 + P − 8 = 0, então P = +5."
                },
                {
                    pergunta: "Qual é o NOX do cobre no sulfato de cobre, CuSO₄?",
                    opcoes: ["+2", "+1", "+6", "0"],
                    correta: 0,
                    explicacao: "O sulfato (SO₄²⁻) tem carga −2. Para o composto ser neutro, o cobre tem NOX +2."
                },
                {
                    pergunta: "Qual é o NOX do cloro no ácido perclórico, HClO₄?",
                    opcoes: ["+7", "+1", "−1", "+4"],
                    correta: 0,
                    explicacao: "H = +1 e O: 4 × −2 = −8. +1 + Cl − 8 = 0, então Cl = +7."
                },
                {
                    pergunta: "Qual é o NOX do nitrogênio no íon nitrato, NO₃⁻?",
                    opcoes: ["+5", "+3", "−1", "+6"],
                    correta: 0,
                    explicacao: "O: 3 × −2 = −6. N − 6 = −1 (a carga do íon), então N = +5."
                },
                {
                    pergunta: "Qual é o NOX do enxofre no dióxido de enxofre, SO₂?",
                    opcoes: ["+4", "+2", "+6", "−4"],
                    correta: 0,
                    explicacao: "O: 2 × −2 = −4. Para a soma dar zero, o enxofre tem NOX +4."
                },
                {
                    pergunta: "Nos hidretos metálicos, como o NaH, qual é o NOX do hidrogênio?",
                    opcoes: ["−1", "+1", "0", "+2"],
                    correta: 0,
                    explicacao: "É uma exceção! Ligado a metal, o hidrogênio fica com NOX −1. O sódio fica com +1."
                },
                {
                    pergunta: "Qual é o NOX do alumínio no óxido de alumínio, Al₂O₃?",
                    opcoes: ["+3", "+2", "+6", "−3"],
                    correta: 0,
                    explicacao: "O: 3 × −2 = −6. Os 2 alumínios somam +6, então cada um tem NOX +3."
                },
                {
                    pergunta: "Qual é o NOX do carbono no carbonato de cálcio, CaCO₃?",
                    opcoes: ["+4", "+2", "−4", "+6"],
                    correta: 0,
                    explicacao: "Ca = +2 e O: 3 × −2 = −6. +2 + C − 6 = 0, então C = +4."
                },
                {
                    pergunta: "Na reação Cu + 2Ag⁺ → Cu²⁺ + 2Ag, o NOX do cobre vai de:",
                    opcoes: ["0 para +2", "+2 para 0", "0 para +1", "+1 para +2"],
                    correta: 0,
                    explicacao: "O cobre metálico (0) vira Cu²⁺ (+2): ele perdeu 2 elétrons e oxidou."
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
                },
                {
                    pergunta: "O que é corrosão?",
                    opcoes: ["O desgaste de um metal causado por reações de oxidação", "O brilho de um metal novo", "O derretimento de um metal", "A mistura de dois metais"],
                    correta: 0,
                    explicacao: "Corrosão é quando o metal oxida com o ambiente (oxigênio, água, sal) e vai se desgastando, como a ferrugem."
                },
                {
                    pergunta: "Por que o ouro quase não enferruja?",
                    opcoes: ["Porque ele tem muita dificuldade para perder elétrons", "Porque ele é sempre pintado", "Porque é muito pesado", "Porque ele não tem elétrons"],
                    correta: 0,
                    explicacao: "O ouro é um metal nobre: oxida muito pouco. Por isso joias de ouro continuam brilhando por anos."
                },
                {
                    pergunta: "Navios e canos de ferro às vezes recebem blocos de zinco ou magnésio. Para que servem?",
                    opcoes: ["Para oxidar no lugar do ferro e proteger o metal", "Para deixar o navio mais pesado", "Para atrair peixes", "Para gerar luz"],
                    correta: 0,
                    explicacao: "É o metal de sacrifício: zinco e magnésio oxidam mais fácil que o ferro, então eles se desgastam e o ferro fica protegido."
                },
                {
                    pergunta: "Por que se coloca cloro na água das piscinas?",
                    opcoes: ["Porque ele oxida e destrói micro-organismos", "Para deixar a água azul", "Para esquentar a água", "Para tirar o sal da água"],
                    correta: 0,
                    explicacao: "Os compostos de cloro são oxidantes fortes. Eles oxidam e destroem bactérias e outros micro-organismos."
                },
                {
                    pergunta: "A água oxigenada faz espuma ao ser colocada num machucado porque:",
                    opcoes: ["Ela se decompõe e libera gás oxigênio", "Ela ferve com o calor do corpo", "Ela vira gás carbônico", "Ela ganha prótons"],
                    correta: 0,
                    explicacao: "Uma enzima do sangue decompõe a H₂O₂ em água e O₂. É uma reação REDOX em que o próprio oxigênio oxida e reduz."
                },
                {
                    pergunta: "Pilhas alcalinas, como as do controle remoto, funcionam com:",
                    opcoes: ["Uma reação REDOX entre zinco e dióxido de manganês", "Energia solar", "Só água e sal", "Ímãs"],
                    correta: 0,
                    explicacao: "Na pilha alcalina, o zinco oxida (ânodo) e o dióxido de manganês reduz (cátodo), gerando corrente elétrica."
                },
                {
                    pergunta: "Antioxidantes como a vitamina C protegem os alimentos porque:",
                    opcoes: ["Eles oxidam no lugar de outras substâncias", "Eles deixam tudo mais doce", "Eles produzem oxigênio", "Eles param os prótons"],
                    correta: 0,
                    explicacao: "O antioxidante é oxidado primeiro, poupando o alimento. É o mesmo motivo de o limão impedir a maçã de escurecer."
                },
                {
                    pergunta: "Na respiração celular, o gás oxigênio que respiramos:",
                    opcoes: ["É reduzido e forma água", "É oxidado e vira glicose", "Não participa de nada", "Vira nitrogênio"],
                    correta: 0,
                    explicacao: "Na respiração, a glicose oxida e o O₂ recebe os elétrons (reduz), formando água e liberando energia."
                },
                {
                    pergunta: "Quando o vinho vira vinagre, o álcool (etanol):",
                    opcoes: ["Oxida e vira ácido acético", "Reduz e vira água", "Vira açúcar", "Não muda nada"],
                    correta: 0,
                    explicacao: "Bactérias usam o oxigênio do ar para oxidar o etanol a ácido acético, o ácido do vinagre."
                },
                {
                    pergunta: "Por que o carvão da churrasqueira solta calor?",
                    opcoes: ["O carbono oxida com o oxigênio (combustão) e libera energia", "O carvão absorve calor do ar", "O carvão ganha elétrons do ar", "O carvão só derrete"],
                    correta: 0,
                    explicacao: "Na combustão, o carbono oxida a CO₂ e o oxigênio reduz. Essa reação REDOX libera muita energia em forma de calor."
                },
                {
                    pergunta: "Por que alimentos embalados a vácuo costumam durar mais?",
                    opcoes: ["Sem oxigênio, oxidam e estragam mais devagar", "O vácuo esquenta o alimento", "O vácuo coloca elétrons no alimento", "A embalagem tem açúcar"],
                    correta: 0,
                    explicacao: "Sem o oxigênio do ar, as reações de oxidação e muitos micro-organismos ficam mais lentos. Por isso o alimento dura mais."
                },
                {
                    pergunta: "Ao trocar o óleo do carro, o óleo velho fica escuro. Um dos motivos é que ele:",
                    opcoes: ["Oxida com o calor e o oxigênio do motor", "Ganha prótons", "Vira água", "Reduz e vira gasolina"],
                    correta: 0,
                    explicacao: "Com o calor do motor, o óleo oxida e forma resíduos escuros, por isso ele precisa ser trocado."
                },
                {
                    pergunta: "Por que guardar a maçã cortada na geladeira faz ela escurecer mais devagar?",
                    opcoes: ["O frio deixa a reação de oxidação mais lenta", "O frio tira o oxigênio da maçã", "A geladeira tem vitamina C", "O frio deixa a maçã ácida"],
                    correta: 0,
                    explicacao: "Em temperatura baixa as reações químicas ficam mais lentas, inclusive a oxidação que escurece a fruta."
                },
                {
                    pergunta: "Os vaga-lumes brilham por causa de:",
                    opcoes: ["Uma reação de oxidação de uma substância chamada luciferina", "Pequenas pilhas no corpo", "Energia solar guardada", "Fogo de verdade"],
                    correta: 0,
                    explicacao: "Uma enzima faz a luciferina oxidar, e essa reação libera energia em forma de luz, quase sem calor."
                },
                {
                    pergunta: "O nome \"inox\", de panelas e talheres, quer dizer:",
                    opcoes: ["Inoxidável: aço que resiste à oxidação", "Aço sem ferro", "Aço feito de ouro", "Aço magnético"],
                    correta: 0,
                    explicacao: "Inox é a abreviação de inoxidável. É um aço que enferruja muito pouco."
                },
                {
                    pergunta: "O aço inox resiste à ferrugem porque tem:",
                    opcoes: ["Cromo, que forma uma camada protetora de óxido", "Ouro misturado", "Tinta por dentro", "Muito oxigênio"],
                    correta: 0,
                    explicacao: "O cromo do aço oxida e forma uma película fina e invisível que protege o ferro por baixo."
                },
                {
                    pergunta: "Por que uma pilha acaba depois de um tempo?",
                    opcoes: ["Os reagentes da reação REDOX vão sendo consumidos", "Os elétrons ficam cansados", "Ela esquenta e derrete", "Ela perde o rótulo"],
                    correta: 0,
                    explicacao: "Quando acaba o metal que oxida ou a substância que reduz, a reação para e a pilha não gera mais corrente."
                },
                {
                    pergunta: "O cabelo descolorido com água oxigenada clareia porque:",
                    opcoes: ["A água oxigenada oxida os pigmentos do cabelo", "Ela tinge o cabelo de branco", "Ela arranca o cabelo", "Ela reduz o cabelo a pó"],
                    correta: 0,
                    explicacao: "A água oxigenada é um oxidante: ela quebra a melanina (o pigmento), e o fio fica mais claro."
                },
                {
                    pergunta: "Por que o fogo apaga quando tampamos uma panela em chamas?",
                    opcoes: ["Falta oxigênio para a combustão continuar", "A tampa esfria tudo na hora", "A tampa tem água", "O fogo foge pelo cabo"],
                    correta: 0,
                    explicacao: "Sem oxigênio a reação REDOX da queima para. Atenção: nunca jogue água em óleo pegando fogo."
                },
                {
                    pergunta: "Os bafômetros modernos medem o álcool usando:",
                    opcoes: ["Uma célula a combustível que oxida o álcool e gera corrente", "Uma câmera", "Um ímã", "Uma balança"],
                    correta: 0,
                    explicacao: "O álcool do sopro oxida dentro do aparelho e gera uma corrente elétrica. Quanto mais álcool, maior a corrente."
                },
                {
                    pergunta: "Dizemos que o corpo \"queima\" os alimentos. Isso quer dizer que eles:",
                    opcoes: ["São oxidados nas células, liberando energia", "Pegam fogo no estômago", "Viram metais", "Reduzem e liberam oxigênio"],
                    correta: 0,
                    explicacao: "Não tem fogo, mas é uma oxidação: os nutrientes perdem elétrons para o oxigênio e liberam energia, como numa combustão lenta."
                },
                {
                    pergunta: "Por que pulseiras e brincos de prata escurecem?",
                    opcoes: ["A prata reage com compostos de enxofre do ar e do suor", "A prata vira ferro", "Por causa da luz do sol", "A prata derrete aos poucos"],
                    correta: 0,
                    explicacao: "A prata oxida e forma sulfeto de prata, que é preto. Por isso ela vai escurecendo com o tempo."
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
    // SORTEIO: cada vez que a missão abre, escolhe 8
    // perguntas do banco, muda a ordem delas e muda a
    // ordem das alternativas (a letra certa muda).
    // ============================================
    const PERGUNTAS_POR_RODADA = 8;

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

        numeroElemento.textContent = `Questão ${atual + 1} de ${perguntas.length} · sorteadas de ${missoes[indice].perguntas.length}`;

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
