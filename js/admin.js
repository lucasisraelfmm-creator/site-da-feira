// ============================================
// REDOX QUEST - PAINEL ADM
// Login com Google ou e-mail/senha. Só os e-mails da
// lista EMAILS_ADM entram (e as regras do Firebase
// bloqueiam qualquer outra pessoa no servidor).
// ============================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
    getAuth, onAuthStateChanged, signInWithPopup, signInWithRedirect, GoogleAuthProvider,
    signInWithEmailAndPassword, createUserWithEmailAndPassword, sendEmailVerification,
    sendPasswordResetEmail, signOut, EmailAuthProvider, linkWithCredential, updatePassword
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
    getFirestore, collection, doc, onSnapshot, updateDoc, deleteDoc, setDoc,
    writeBatch, increment, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import { firebaseConfig, EMAILS_ADM } from "./firebase-config.js";

// App separado ("adm") para não misturar com o jogador anônimo deste navegador
const app = initializeApp(firebaseConfig, "adm");
const auth = getAuth(app);
auth.languageCode = "pt";
const db = getFirestore(app);

const TOTAL_MISSOES = 6;
const $ = (id) => document.getElementById(id);

const telas = ["telaLogin", "telaVerificar", "telaNegado", "telaPainel"];
function mostrarTela(id) {
    telas.forEach(t => { $(t).hidden = t !== id; });
    $("botaoSair").hidden = id === "telaLogin";
}

let temporizadorAviso;
function avisar(mensagem) {
    const n = $("notificacao");
    n.textContent = mensagem;
    n.classList.add("mostrar");
    clearTimeout(temporizadorAviso);
    temporizadorAviso = setTimeout(() => n.classList.remove("mostrar"), 3000);
}

function mensagem(id, texto, tipo = "erro") {
    const el = $(id);
    el.textContent = texto;
    el.dataset.tipo = tipo;
}

const ehAdm = (email) => EMAILS_ADM.includes(String(email || "").toLowerCase());

function traduzirErro(erro) {
    const codigo = erro && erro.code ? erro.code : "";
    const textos = {
        "auth/invalid-credential": "E-mail ou senha errados. Se você já entrou antes pelo Google, use o botão \"Entrar com Google\" e crie sua senha lá dentro do painel.",
        "auth/wrong-password": "Senha errada.",
        "auth/user-not-found": "Esse e-mail ainda não tem senha. Use \"Primeiro acesso\".",
        "auth/email-already-in-use": "Esse e-mail já tem cadastro. Se você entrou pelo Google, use \"Entrar com Google\" e crie sua senha dentro do painel. Se já tinha senha, use \"Esqueci a senha\".",
        "auth/requires-recent-login": "Por segurança, clique em Sair, entre de novo e tente outra vez.",
        "auth/provider-already-linked": "Essa conta já tem senha. Digite a nova senha para trocar.",
        "auth/credential-already-in-use": "Esse e-mail já está ligado a outra conta.",
        "auth/weak-password": "A senha precisa ter pelo menos 6 caracteres.",
        "auth/invalid-email": "Esse e-mail não é válido.",
        "auth/too-many-requests": "Muitas tentativas. Espere um pouco e tente de novo.",
        "auth/popup-closed-by-user": "A janela do Google foi fechada antes de terminar.",
        "auth/network-request-failed": "Sem internet. Confira a conexão.",
        "permission-denied": "O banco recusou: este e-mail não tem permissão de ADM."
    };
    return textos[codigo] || "Não deu certo. Tente de novo.";
}


// ============================================
// LOGIN
// ============================================

$("entrarGoogle").addEventListener("click", async () => {
    const provedor = new GoogleAuthProvider();
    provedor.setCustomParameters({ prompt: "select_account" });
    try {
        await signInWithPopup(auth, provedor);
    } catch (erro) {
        if (erro.code === "auth/popup-blocked" || erro.code === "auth/operation-not-supported-in-this-environment") {
            await signInWithRedirect(auth, provedor);
        } else {
            mensagem("mensagemLogin", traduzirErro(erro));
        }
    }
});

$("formLogin").addEventListener("submit", async (evento) => {
    evento.preventDefault();
    const email = $("campoEmail").value.trim().toLowerCase();
    const senha = $("campoSenha").value;

    if (!ehAdm(email)) {
        mensagem("mensagemLogin", "Esse e-mail não é administrador do REDOX Quest.");
        return;
    }

    try {
        await signInWithEmailAndPassword(auth, email, senha);
    } catch (erro) {
        mensagem("mensagemLogin", traduzirErro(erro));
    }
});

$("criarSenha").addEventListener("click", async () => {
    const email = $("campoEmail").value.trim().toLowerCase();
    const senha = $("campoSenha").value;

    if (!ehAdm(email)) {
        mensagem("mensagemLogin", "Digite um e-mail de ADM e a senha que você quer usar, depois clique aqui.");
        return;
    }
    if (senha.length < 6) {
        mensagem("mensagemLogin", "Digite a senha que você quer usar (mínimo 6 caracteres) e clique aqui de novo.");
        return;
    }

    try {
        const resultado = await createUserWithEmailAndPassword(auth, email, senha);
        await sendEmailVerification(resultado.user);
    } catch (erro) {
        mensagem("mensagemLogin", traduzirErro(erro));
    }
});

$("esqueciSenha").addEventListener("click", async () => {
    const email = $("campoEmail").value.trim().toLowerCase();
    if (!ehAdm(email)) {
        mensagem("mensagemLogin", "Digite seu e-mail de ADM no campo acima e clique aqui de novo.");
        return;
    }
    try {
        await sendPasswordResetEmail(auth, email);
        mensagem("mensagemLogin", "Pronto! Mandamos um link para criar uma senha nova no seu e-mail.", "ok");
    } catch (erro) {
        mensagem("mensagemLogin", traduzirErro(erro));
    }
});

$("jaConfirmei").addEventListener("click", async () => {
    if (!auth.currentUser) return;
    await auth.currentUser.reload();
    await auth.currentUser.getIdToken(true);
    if (auth.currentUser.emailVerified) {
        entrarNoPainel(auth.currentUser);
    } else {
        mensagem("mensagemVerificar", "Ainda não aparece confirmado. Abriu o link do e-mail? Olhe também a caixa de spam.");
    }
});

$("reenviarEmail").addEventListener("click", async () => {
    try {
        await sendEmailVerification(auth.currentUser);
        mensagem("mensagemVerificar", "E-mail mandado de novo.", "ok");
    } catch (erro) {
        mensagem("mensagemVerificar", traduzirErro(erro));
    }
});

$("botaoSair").addEventListener("click", () => signOut(auth));
$("sairNegado").addEventListener("click", () => signOut(auth));

let pararJogadores = null;
let pararConfig = null;

onAuthStateChanged(auth, (usuario) => {
    if (pararJogadores) { pararJogadores(); pararJogadores = null; }
    if (pararConfig) { pararConfig(); pararConfig = null; }

    if (!usuario) {
        mostrarTela("telaLogin");
        return;
    }

    if (!ehAdm(usuario.email)) {
        $("emailNegado").textContent = usuario.email || "(sem e-mail)";
        mostrarTela("telaNegado");
        return;
    }

    if (!usuario.emailVerified) {
        $("emailVerificar").textContent = usuario.email;
        mostrarTela("telaVerificar");
        return;
    }

    entrarNoPainel(usuario);
});


// ============================================
// PAINEL
// ============================================

let jogadores = [];
const abertos = new Set();

function entrarNoPainel(usuario) {
    $("emailAdm").textContent = usuario.email;
    mostrarTela("telaPainel");

    pararJogadores = onSnapshot(collection(db, "jogadores"), (lista) => {
        jogadores = [];
        lista.forEach(d => jogadores.push({ id: d.id, ...d.data() }));
        desenharNumeros();
        desenharLista();
    }, (erro) => {
        $("listaAdm").innerHTML = "";
        const p = document.createElement("p");
        p.className = "adm-vazio";
        p.textContent = traduzirErro(erro);
        $("listaAdm").appendChild(p);
    });

    pararConfig = onSnapshot(doc(db, "config", "geral"), (foto) => {
        const c = foto.exists() ? foto.data() : {};
        if (document.activeElement !== $("campoAviso")) {
            $("campoAviso").value = c.aviso || "";
        }
        $("rankingVisivel").checked = c.rankingVisivel !== false;
    });
}

function desenharNumeros() {
    const total = jogadores.length;
    const xp = jogadores.reduce((s, j) => s + (j.xp || 0), 0);
    const missoes = jogadores.reduce((s, j) => s + (j.missoesConcluidas || []).length, 0);
    const certas = jogadores.reduce((s, j) => s + (j.respostasCorretas || 0), 0);
    const respondidas = jogadores.reduce((s, j) => s + (j.respostasRespondidas || 0), 0);

    $("numJogadores").textContent = total;
    $("numXp").textContent = xp.toLocaleString("pt-BR");
    $("numMissoes").textContent = missoes;
    $("numAcertos").textContent = respondidas ? `${Math.round((certas / respondidas) * 100)}%` : "0%";
}

function dataTexto(ts) {
    if (!ts || !ts.toDate) return "—";
    return ts.toDate().toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
}

function icone(nome) {
    return `<svg class="icone" aria-hidden="true"><use href="#i-${nome}"/></svg>`;
}

function desenharLista() {
    const caixa = $("listaAdm");
    const busca = $("buscaJogador").value.trim().toLowerCase();
    const ordem = $("ordemJogadores").value;

    let lista = jogadores.filter(j => (j.nome || "").toLowerCase().includes(busca));

    if (ordem === "nome") {
        lista.sort((a, b) => (a.nome || "").localeCompare(b.nome || "", "pt-BR"));
    } else if (ordem === "recente") {
        lista.sort((a, b) => (b.atualizadoEm?.toMillis?.() || 0) - (a.atualizadoEm?.toMillis?.() || 0));
    } else {
        lista.sort((a, b) => (b.xp || 0) - (a.xp || 0));
    }

    caixa.innerHTML = "";

    if (lista.length === 0) {
        const p = document.createElement("p");
        p.className = "adm-vazio";
        p.textContent = jogadores.length ? "Ninguém com esse nome." : "Ainda não tem nenhum jogador.";
        caixa.appendChild(p);
        return;
    }

    lista.forEach((j) => {
        const item = document.createElement("details");
        item.className = "adm-jogador" + (j.bloqueado ? " bloqueado" : "");
        item.dataset.id = j.id;
        if (abertos.has(j.id)) item.open = true;

        item.addEventListener("toggle", () => {
            if (item.open) abertos.add(j.id); else abertos.delete(j.id);
        });

        // Resumo (a linha que aparece fechada)
        const resumo = document.createElement("summary");

        const avatar = document.createElement("span");
        avatar.className = "adm-avatar";
        avatar.textContent = j.avatar || "👤";

        const nome = document.createElement("span");
        nome.className = "adm-nome";
        nome.textContent = j.nome || "(sem nome)";
        if (j.bloqueado) {
            const tag = document.createElement("small");
            tag.textContent = " fora do ranking";
            nome.appendChild(tag);
        }

        const info = document.createElement("span");
        info.className = "adm-info";
        info.textContent = `${(j.missoesConcluidas || []).length}/${TOTAL_MISSOES} missões · ${j.respostasCorretas || 0} acertos`;

        const xp = document.createElement("strong");
        xp.className = "adm-xp";
        xp.textContent = `${j.xp || 0} XP`;

        resumo.append(avatar, nome, info, xp);
        resumo.insertAdjacentHTML("beforeend", icone("seta-baixo").replace('class="icone"', 'class="icone topico-seta"'));

        // Ações
        const corpo = document.createElement("div");
        corpo.className = "adm-acoes";
        corpo.innerHTML = `
            <div class="adm-acao">
                <span class="adm-rotulo">${icone("lapis")} Nome</span>
                <div class="adm-linha">
                    <input type="text" maxlength="20" class="campo-nome" aria-label="Novo nome">
                    <button type="button" class="botao-secundario" data-acao="nome">Salvar nome</button>
                </div>
            </div>

            <div class="adm-acao">
                <span class="adm-rotulo">${icone("raio")} Pontos (XP)</span>
                <div class="adm-linha adm-pontos">
                    <button type="button" data-acao="xp" data-valor="-50">−50</button>
                    <button type="button" data-acao="xp" data-valor="-10">−10</button>
                    <button type="button" data-acao="xp" data-valor="10">+10</button>
                    <button type="button" data-acao="xp" data-valor="50">+50</button>
                    <button type="button" data-acao="xp" data-valor="100">+100</button>
                </div>
                <div class="adm-linha">
                    <input type="number" min="0" step="1" class="campo-xp" aria-label="XP exato">
                    <button type="button" class="botao-secundario" data-acao="definir-xp">Definir XP exato</button>
                </div>
            </div>

            <div class="adm-acao">
                <span class="adm-rotulo">${icone("bandeira")} Progresso</span>
                <div class="adm-linha adm-quebra">
                    <button type="button" class="botao-secundario" data-acao="liberar">Liberar todas as missões</button>
                    <button type="button" class="botao-secundario" data-acao="tirar-medalhas">Tirar medalhas</button>
                    <button type="button" class="botao-secundario" data-acao="zerar"
                        data-confirmar="Zerar XP, missões e medalhas? Clique de novo">Zerar progresso</button>
                </div>
            </div>

            <div class="adm-acao">
                <span class="adm-rotulo">${icone("escudo")} Jogador</span>
                <div class="adm-linha adm-quebra">
                    <button type="button" class="botao-secundario" data-acao="bloquear"></button>
                    <button type="button" class="botao-perigo" data-acao="excluir"
                        data-confirmar="Excluir este jogador? Clique de novo">Excluir jogador</button>
                </div>
                <p class="adm-detalhe">Última atividade: ${dataTexto(j.atualizadoEm)}</p>
            </div>
        `;

        corpo.querySelector(".campo-nome").value = j.nome || "";
        corpo.querySelector(".campo-xp").value = j.xp || 0;
        corpo.querySelector('[data-acao="bloquear"]').textContent =
            j.bloqueado ? "Voltar para o ranking" : "Tirar do ranking";

        item.append(resumo, corpo);
        caixa.appendChild(item);
    });
}

$("buscaJogador").addEventListener("input", desenharLista);
$("ordemJogadores").addEventListener("change", desenharLista);


// Botões que pedem um segundo clique para confirmar
function confirmou(botao) {
    if (!botao.dataset.confirmar) return true;
    if (botao.dataset.armado === "1") {
        botao.dataset.armado = "";
        botao.textContent = botao.dataset.textoOriginal;
        return true;
    }
    botao.dataset.textoOriginal = botao.textContent;
    botao.dataset.armado = "1";
    botao.textContent = botao.dataset.confirmar;
    setTimeout(() => {
        if (botao.dataset.armado === "1") {
            botao.dataset.armado = "";
            botao.textContent = botao.dataset.textoOriginal;
        }
    }, 4000);
    return false;
}

$("listaAdm").addEventListener("click", async (evento) => {
    const botao = evento.target.closest("button[data-acao]");
    if (!botao) return;

    const item = botao.closest(".adm-jogador");
    const id = item.dataset.id;
    const j = jogadores.find(x => x.id === id);
    if (!j) return;

    if (!confirmou(botao)) return;

    const ref = doc(db, "jogadores", id);
    const acao = botao.dataset.acao;

    try {
        if (acao === "nome") {
            const novo = item.querySelector(".campo-nome").value.trim();
            if (novo.length < 2) { avisar("O nome precisa ter pelo menos 2 letras."); return; }
            await updateDoc(ref, { nome: novo.slice(0, 20), atualizadoEm: serverTimestamp() });
            avisar(`Nome trocado para ${novo}.`);
        }

        if (acao === "xp") {
            const valor = Number(botao.dataset.valor);
            const novo = Math.max(0, (j.xp || 0) + valor);
            await updateDoc(ref, { xp: novo, atualizadoEm: serverTimestamp() });
            avisar(`${j.nome}: ${valor > 0 ? "+" : ""}${valor} XP (agora ${novo}).`);
        }

        if (acao === "definir-xp") {
            const novo = Math.max(0, Math.round(Number(item.querySelector(".campo-xp").value) || 0));
            await updateDoc(ref, { xp: novo, atualizadoEm: serverTimestamp() });
            avisar(`${j.nome} agora tem ${novo} XP.`);
        }

        if (acao === "liberar") {
            const todas = Array.from({ length: TOTAL_MISSOES }, (_, i) => i);
            await updateDoc(ref, { missoesConcluidas: todas, atualizadoEm: serverTimestamp() });
            avisar(`Todas as missões liberadas para ${j.nome}.`);
        }

        if (acao === "tirar-medalhas") {
            await updateDoc(ref, { medalhas: [], atualizadoEm: serverTimestamp() });
            avisar(`Medalhas de ${j.nome} removidas.`);
        }

        if (acao === "zerar") {
            await updateDoc(ref, {
                xp: 0, missoesConcluidas: [], medalhas: [],
                respostasCorretas: 0, respostasRespondidas: 0,
                atualizadoEm: serverTimestamp()
            });
            avisar(`Progresso de ${j.nome} zerado.`);
        }

        if (acao === "bloquear") {
            await updateDoc(ref, { bloqueado: !j.bloqueado });
            avisar(j.bloqueado ? `${j.nome} voltou para o ranking.` : `${j.nome} saiu do ranking.`);
        }

        if (acao === "excluir") {
            await deleteDoc(ref);
            abertos.delete(id);
            avisar(`${j.nome} foi excluído.`);
        }
    } catch (erro) {
        avisar(traduzirErro(erro));
    }
});


// ============================================
// AÇÕES GERAIS
// ============================================

async function salvarConfig(campos) {
    await setDoc(doc(db, "config", "geral"), { ...campos, atualizadoEm: serverTimestamp() }, { merge: true });
}

$("salvarAviso").addEventListener("click", async () => {
    try {
        await salvarConfig({ aviso: $("campoAviso").value.trim() });
        avisar("Aviso publicado no site.");
    } catch (erro) { avisar(traduzirErro(erro)); }
});

$("apagarAviso").addEventListener("click", async () => {
    try {
        $("campoAviso").value = "";
        await salvarConfig({ aviso: "" });
        avisar("Aviso apagado.");
    } catch (erro) { avisar(traduzirErro(erro)); }
});

$("rankingVisivel").addEventListener("change", async (evento) => {
    try {
        await salvarConfig({ rankingVisivel: evento.target.checked });
        avisar(evento.target.checked ? "Ranking aparecendo no site." : "Ranking escondido do site.");
    } catch (erro) { avisar(traduzirErro(erro)); }
});

async function emLotes(acaoPorJogador) {
    // O Firebase aceita até 500 mudanças por vez
    for (let i = 0; i < jogadores.length; i += 400) {
        const lote = writeBatch(db);
        jogadores.slice(i, i + 400).forEach(j => acaoPorJogador(lote, doc(db, "jogadores", j.id), j));
        await lote.commit();
    }
}

$("darBonusTodos").addEventListener("click", async () => {
    const valor = Math.round(Number($("bonusTodos").value) || 0);
    if (!valor || !jogadores.length) return;
    try {
        await emLotes((lote, ref, j) => {
            if (valor < 0) {
                lote.update(ref, { xp: Math.max(0, (j.xp || 0) + valor) });
            } else {
                lote.update(ref, { xp: increment(valor) });
            }
        });
        avisar(`${valor > 0 ? "+" : ""}${valor} XP para todos os ${jogadores.length} jogadores.`);
    } catch (erro) { avisar(traduzirErro(erro)); }
});

$("apagarTodos").addEventListener("click", async (evento) => {
    if (!confirmou(evento.currentTarget)) return;
    try {
        await emLotes((lote, ref) => lote.delete(ref));
        abertos.clear();
        avisar("Todos os jogadores foram apagados.");
    } catch (erro) { avisar(traduzirErro(erro)); }
});

$("exportarCsv").addEventListener("click", () => {
    const linhas = [["Posição", "Nome", "XP", "Missões concluídas", "Acertos", "Respondidas", "No ranking"]];
    [...jogadores].sort((a, b) => (b.xp || 0) - (a.xp || 0)).forEach((j, i) => {
        linhas.push([i + 1, j.nome || "", j.xp || 0, (j.missoesConcluidas || []).length,
            j.respostasCorretas || 0, j.respostasRespondidas || 0, j.bloqueado ? "não" : "sim"]);
    });
    const texto = linhas.map(l => l.map(c => `"${String(c).replace(/"/g, '""')}"`).join(";")).join("\r\n");
    const arquivo = new Blob(["﻿" + texto], { type: "text/csv;charset=utf-8" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(arquivo);
    link.download = "ranking-redox-quest.csv";
    link.click();
    URL.revokeObjectURL(link.href);
});


// ============================================
// CRIAR OU TROCAR A SENHA DO ADM
// (quem entrou pelo Google ganha também login com senha)
// ============================================

$("formSenha").addEventListener("submit", async (evento) => {
    evento.preventDefault();
    const usuario = auth.currentUser;
    const senha = $("novaSenha").value;
    if (!usuario) return;

    if (senha.length < 6) {
        mensagem("mensagemSenha", "A senha precisa ter pelo menos 6 caracteres.");
        return;
    }

    try {
        const temSenha = usuario.providerData.some(p => p.providerId === "password");
        if (temSenha) {
            await updatePassword(usuario, senha);
        } else {
            await linkWithCredential(usuario, EmailAuthProvider.credential(usuario.email, senha));
        }
        $("novaSenha").value = "";
        mensagem("mensagemSenha", "Senha salva! Agora você também entra com e-mail e senha.", "ok");
    } catch (erro) {
        mensagem("mensagemSenha", traduzirErro(erro));
    }
});
