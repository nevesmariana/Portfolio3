const API_URL = "http://localhost:3000";

let admin = false;

// =========================
// ADMIN
// =========================

function ativarAdmin() {

    const senha = prompt("Senha admin:");

    if (senha === "1234") {

        admin = true;

        alert("Modo admin ativado!");

        // MOSTRAR BOTÃO
        document
            .getElementById("toggleContatoFormBtn")
            ?.classList.remove("d-none");

        // RECARREGA CONTATOS
        carregarContatos();

    } else {

        alert("Senha incorreta");
    }
}

// =========================
// CLICK CONTATO
// =========================

let clicks = 0;

const adminBtn =
    document.getElementById("adminContato");

if (adminBtn) {

    adminBtn.addEventListener("click", () => {

        clicks++;

        if (clicks === 5) {

            ativarAdmin();

            clicks = 0;
        }
    });
}

// =========================
// CARREGAR
// =========================

async function carregarContatos() {

    try {

        const response =
            await fetch(`${API_URL}/contato`);

        const contatos =
            await response.json();

        const container =
            document.getElementById("contatos-container");

        container.innerHTML = contatos.map(contato => `

            <div class="contact-item mb-4">

                <i class="${contato.icone} contact-icon"></i>

                <p>${contato.nome}</p>

                <a href="${contato.link}"
                   target="_blank"
                   class="btn btn-custom">

                    ${contato.botao || "Acessar"}
                </a>

                ${admin ? `
                    <button
                        class="btn btn-danger mt-2"
                        onclick="deletarContato(${contato.id})">

                        Excluir

                    </button>
                ` : ""}

            </div>

        `).join("");

    } catch (error) {

        console.error(
            "Erro ao carregar contatos:",
            error
        );
    }
}

// =========================
// CRIAR
// =========================

async function criarContato(event) {

    event.preventDefault();

    const contato = {

        nome:
            document.getElementById("nome").value,

        icone:
            document.getElementById("icone").value,

        link:
            document.getElementById("link").value,

        botao:
            document.getElementById("botao").value
    };

    try {

        const response = await fetch(

            `${API_URL}/contato`,

            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(contato)
            }
        );

        if (!response.ok) {

            throw new Error(
                "Erro ao salvar contato"
            );
        }

        document
            .getElementById("formContato")
            .reset();

        carregarContatos();

    } catch (error) {

        console.error(error);
    }
}

// =========================
// DELETE
// =========================

async function deletarContato(id) {

    try {

        await fetch(

            `${API_URL}/contato/${id}`,

            {
                method: "DELETE"
            }
        );

        carregarContatos();

    } catch (error) {

        console.error(error);
    }
}

window.deletarContato = deletarContato;

// =========================
// TOGGLE FORM
// =========================

document
    .getElementById("toggleContatoFormBtn")
    ?.addEventListener("click", () => {

        const form =
            document.getElementById("formContatoWrapper");

        form.style.display =

            form.style.display === "none"

            ? "block"

            : "none";
    });

document
    .getElementById("formContato")
    ?.addEventListener("submit", criarContato);

carregarContatos();