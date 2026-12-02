// ============================================
// REDOX QUEST - CONEXÃO COM O BANCO DE DADOS (FIREBASE)
// Guarda o perfil de cada jogador na nuvem, mantém o
// ranking ao vivo e recebe as mudanças feitas pelo ADM.
// Se a internet cair, o jogo continua funcionando só
// no aparelho (localStorage).
// ============================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth, signInAnonymously, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import {
    getFirestore, doc, setDoc, onSnapshot, collection, query,
    orderBy, limit, serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import { firebaseConfig } from "./firebase-config.js";

const CHAVE_DADOS = "redoxQuestDados";
const CHAVE_NUVEM = "redoxQuestNuvem";

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

let uid = null;
let temporizador = null;

function lerLocal() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE_DADOS)) || null;
    } catch (erro) {
        return null;
    }
}

function lerNuvem() {
    try {
        return JSON.parse(localStorage.getItem(CHAVE_NUVEM)) || {};
    } catch (erro) {
        return {};
    }
}

function avisar(nome, detalhe) {
    window.dispatchEvent(new CustomEvent(nome, { detail: detalhe }));
}

// Envia o perfil deste aparelho para o banco
async function enviar() {
    const dados = lerLocal();
    if (!uid || !dados || !dados.perfil) return;

    const registro = {
        nome: String(dados.perfil.nome || "").slice(0, 20),
        avatar: dados.perfil.avatar || "👩‍🔬",
        xp: Math.max(0, Math.round(Number(dados.xp) || 0)),
        respostasCorretas: Math.round(Number(dados.respostasCorretas) || 0),
        respostasRespondidas: Math.round(Number(dados.respostasRespondidas) || 0),
        missoesConcluidas: Array.isArray(dados.missoesConcluidas) ? dados.missoesConcluidas : [],
        medalhas: Array.isArray(dados.medalhas) ? dados.medalhas : [],
        atualizadoEm: serverTimestamp()
    };

    if (registro.nome.length < 2) return;

    try {
        await setDoc(doc(db, "jogadores", uid), registro, { merge: true });
        localStorage.setItem(CHAVE_NUVEM, JSON.stringify({ uid, sincronizado: true }));
    } catch (erro) {
        console.warn("REDOX: não deu para salvar na nuvem agora.", erro.code || erro);
    }
}

// As páginas avisam "redox:salvo" sempre que o jogador muda algo
window.addEventListener("redox:salvo", () => {
    clearTimeout(temporizador);
    temporizador = setTimeout(enviar, 400);
});

// Recebe mudanças do próprio perfil (por exemplo, feitas pelo ADM)
function ouvirMeuPerfil() {
    onSnapshot(doc(db, "jogadores", uid), (foto) => {
        if (foto.metadata.hasPendingWrites) return;

        const local = lerLocal();
        const nuvemInfo = lerNuvem();

        if (!foto.exists()) {
            // O ADM removeu este jogador: limpa o aparelho
            if (nuvemInfo.uid === uid && nuvemInfo.sincronizado) {
                localStorage.removeItem(CHAVE_DADOS);
                localStorage.removeItem(CHAVE_NUVEM);
                avisar("redox:removido");
            } else if (local && local.perfil) {
                enviar();
            }
            return;
        }

        const n = foto.data();
        const novo = {
            ...(local || {}),
            perfil: { ...((local && local.perfil) || {}), nome: n.nome, avatar: n.avatar },
            xp: n.xp || 0,
            respostasCorretas: n.respostasCorretas || 0,
            respostasRespondidas: n.respostasRespondidas || 0,
            missoesConcluidas: Array.isArray(n.missoesConcluidas) ? n.missoesConcluidas : [],
            medalhas: Array.isArray(n.medalhas) ? n.medalhas : [],
            bloqueado: !!n.bloqueado
        };

        const mudou = JSON.stringify(local) !== JSON.stringify(novo);
        localStorage.setItem(CHAVE_DADOS, JSON.stringify(novo));
        localStorage.setItem(CHAVE_NUVEM, JSON.stringify({ uid, sincronizado: true }));

        if (mudou) avisar("redox:atualizado");
    }, (erro) => console.warn("REDOX: perfil na nuvem indisponível.", erro.code || erro));
}

// Ranking ao vivo (todos os jogadores)
function ouvirRanking() {
    const consulta = query(collection(db, "jogadores"), orderBy("xp", "desc"), limit(300));

    onSnapshot(consulta, (lista) => {
        const jogadores = [];
        lista.forEach((d) => {
            const j = d.data();
            if (!j.bloqueado) {
                jogadores.push({ id: d.id, nome: j.nome, avatar: j.avatar, xp: j.xp || 0 });
            }
        });
        avisar("redox:ranking", { jogadores, meuId: uid });
    }, (erro) => console.warn("REDOX: ranking indisponível.", erro.code || erro));
}

// Configurações gerais definidas pelo ADM (aviso, ranking visível)
function ouvirConfig() {
    onSnapshot(doc(db, "config", "geral"), (foto) => {
        avisar("redox:config", foto.exists() ? foto.data() : {});
    }, () => {});
}

onAuthStateChanged(auth, (usuario) => {
    if (!usuario) return;
    uid = usuario.uid;
    window.RedoxNuvem = { uid, online: true };
    ouvirMeuPerfil();
    ouvirRanking();
    ouvirConfig();
    avisar("redox:online", { uid });
});

signInAnonymously(auth).catch((erro) => {
    console.warn("REDOX: modo sem internet (só neste aparelho).", erro.code || erro);
});
