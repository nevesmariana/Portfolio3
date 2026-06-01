export function renderizarFormacoes(formacoes, admin = false) {

    const container = document.getElementById("formacao-container");

    if (!container) return;

    container.innerHTML = formacoes.map(f => `

        <div class="col-md-7 mb-4">

            <div class="card shadow-sm p-4 text-center border-secondary">

                <h4 class="mb-4">
                    ${f.curso}
                </h4>

                <p class="mb-4">
                    Instituição: ${f.instituicao}
                </p>

                <p>
                    Período: ${f.periodo}
                </p>

                ${admin ? `
                    <div class="mt-3">
                        <button
                            class="btn btn-danger btn-sm deletar-formacao"
                            data-id="${f.id}"
                        >
                            Apagar
                        </button>
                    </div>
                ` : ""}

            </div>

        </div>

    `).join("");
}

const API_URL = "http://localhost:3000";

export function configurarFormacoes(admin, atualizarTela) {

    const btn = document.getElementById("toggleFormacaoFormBtn");
    const wrapper = document.getElementById("formFormacaoWrapper");
    const form = document.getElementById("formFormacao");

    if (!btn || !wrapper || !form) return;

    btn.style.display = admin ? "inline-block" : "none";

    btn.onclick = () => {

        wrapper.style.display =
            wrapper.style.display === "none"
                ? "block"
                : "none";

    };

    form.onsubmit = async (e) => {

        e.preventDefault();

        const curso =
            document.getElementById("cursoFormacao").value;

        const instituicao =
            document.getElementById("instituicaoFormacao").value;

        const periodo =
            document.getElementById("periodoFormacao").value;

        await fetch(`${API_URL}/formacoes`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                curso,
                instituicao,
                periodo
            })

        });

        form.reset();

        wrapper.style.display = "none";

        atualizarTela();
    };

    document
        .querySelectorAll(".deletar-formacao")
        .forEach(btn => {

            btn.onclick = async () => {

                const id = btn.dataset.id;

                await fetch(`${API_URL}/formacoes/${id}`, {
                    method: "DELETE"
                });

                atualizarTela();
            };

        });
}