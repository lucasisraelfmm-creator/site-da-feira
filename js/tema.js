// ============================================
// REDOX QUEST - MODO NOTURNO
// Usado pela página inicial e pelas missões.
// O tema escolhido fica salvo no navegador.
// ============================================

(function () {
    const CHAVE_TEMA = "redoxTema";

    function temaInicial() {
        try {
            const salvo = localStorage.getItem(CHAVE_TEMA);
            if (salvo) return salvo;
        } catch (erro) {}

        // Sem escolha salva: segue o tema do computador/celular
        return window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light";
    }

    function aplicarTema(tema, salvar) {
        const noturno = tema === "dark";
        document.documentElement.dataset.theme = noturno ? "dark" : "light";

        if (salvar) {
            try {
                localStorage.setItem(CHAVE_TEMA, noturno ? "dark" : "light");
            } catch (erro) {}
        }

        const botao = document.getElementById("botaoTema");

        if (botao) {
            botao.title = noturno ? "Voltar para o modo claro" : "Ativar modo noturno";
            botao.setAttribute("aria-label", botao.title);
        }
    }

    aplicarTema(temaInicial(), false);

    const botao = document.getElementById("botaoTema");

    if (botao) {
        botao.addEventListener("click", () => {
            const atual = document.documentElement.dataset.theme;
            aplicarTema(atual === "dark" ? "light" : "dark", true);
        });
    }
})();
