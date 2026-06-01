import { fetchData } from "./api.js";
import { renderizarCompetencias } from "./render/competencia.js";
import { renderizarProjetos, configurarProjetos } from "./render/projetos.js";
import { renderizarCertificados, configurarCertificados } from "./render/certificados.js";
import { renderizarFormacoes, configurarFormacoes } from "./render/formacoes.js";

// Variável de estado do Admin
let admin = false;

// =========================
// GREETING
// =========================
function getGreeting() {
    const el = document.getElementById("greeting");
    if (!el) return;
    const hour = new Date().getHours();
    if (hour < 12) el.textContent = "Bom dia, seja bem-vindo(a)!";
    else if (hour < 18) el.textContent = "Boa tarde, seja bem-vindo(a)!";
    else el.textContent = "Boa noite, seja bem-vindo(a)!";
}

// =========================
// ADMIN LOGIC
// =========================
function ativarAdmin() {
    const senha = prompt("Senha admin:");

    if (senha === "1234") {
        admin = true;

        alert("Modo admin ativado!");

        // MOSTRAR BOTÕES
        document.getElementById("toggleFormBtn")?.classList.add("exibe");
        document.getElementById("toggleCursoFormBtn")?.classList.add("exibe");
        document.getElementById("toggleCompetenciaFormBtn")?.classList.add("exibe");
        document.getElementById("toggleFormacaoFormBtn")?.classList.add("exibe");

        atualizarTela();

        document
            .getElementById(
                "toggleCompetenciaFormBtn"
            )
            ?.classList.add("exibe");

    } else {
        alert("Senha incorreta");
    }
}

// Configuração do clique na logo para Admin
let clicks = 0;
const logo = document.querySelector(".navbar-brand");
if (logo) {
    logo.addEventListener("click", () => {
        clicks++;
        if (clicks === 5) {
            ativarAdmin();
            clicks = 0;
        }
    });
}

// =======================
// CARREGAMENTO DE DADOS
// =======================
async function init() {
    // Busca todos os dados simultaneamente
    const [competencias, projetos, certificados, formacoes] = await Promise.all([
        fetchData("/competencias"),
        fetchData("/projetos"),
        fetchData("/cursos"),
        fetchData("/formacoes")
    ]);
    console.log("Dados recebidos:", { competencias, projetos, certificados, formacoes })

    // Renderiza passando o estado do admin para as funções
    renderizarCompetencias(competencias, admin);
    renderizarProjetos(projetos, admin);
    configurarProjetos(admin, atualizarTela);
    renderizarCertificados(certificados, admin);
    configurarCertificados(admin, atualizarTela);
    renderizarFormacoes(formacoes, admin);
    configurarFormacoes(admin, atualizarTela);
}

// =========================
// UPDATE GERAL
// =========================
function atualizarTela() {
    // Controla a visibilidade dos formulários de adição
    const formProj = document.getElementById("formProjeto");
    const formCurs = document.getElementById("formCurso");

    if (formProj) formProj.classList.toggle("d-none", !admin);
    if (formCurs) formCurs.classList.toggle("d-none", !admin);

    // Recarrega os renderizadores com o novo estado de admin
    init();
}

getGreeting();
init();

