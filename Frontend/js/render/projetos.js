export function renderizarProjetos(projetos, admin = false) {

    const container = document.getElementById("projects-container");

    if (!container) return;

    container.innerHTML = "";

    projetos.forEach(projeto => {

        container.innerHTML += `
            <div class="col-lg-4 col-md-6">
                <div class="card project-card shadow h-100">

                    <img src="http://localhost:3000${projeto.img}"
                    alt="${projeto.titulo}"
                    class="card-img-top">

                    <div class="card-body d-flex flex-column">

                        <h5 class="card-title">
                            ${projeto.titulo}
                        </h5>

                        <p class="card-text">
                            ${projeto.descricao}
                        </p>

                        <a href="${projeto.link}" 
                           target="_blank"
                           class="btn btn-custom mb-2">
                           Ver no GitHub
                        </a>

                        ${admin ? `
    <button
        class="btn btn-danger btn-sm mt-auto deletar-projeto"
        data-id="${projeto.id}">
        Apagar
    </button>
` : ""}
                    </div>
                </div>
            </div>
        `;
    });
}

const API_URL = "http://localhost:3000";

export function configurarProjetos(admin, atualizarTela) {

    const btn = document.getElementById("toggleFormBtn");
    const wrapper = document.getElementById("formWrapper");
    const form = document.getElementById("formProjeto");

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

        const titulo =
            document.getElementById("titulo").value;

        const descricao =
            document.getElementById("descricao").value;

        const imagem = document.getElementById("img").files[0];

        const formData = new FormData();

        formData.append("titulo", titulo);
        formData.append("descricao", descricao);
        formData.append("link", link);
        formData.append("imagem", imagem);

        const response = await fetch(
            `${API_URL}/projetos`,
            {
                method: "POST",
                body: formData
            }
        );

        console.log(await response.text());

        form.reset();

        wrapper.style.display = "none";

        atualizarTela();
    };

    document
        .querySelectorAll(".deletar-projeto")
        .forEach(btn => {

            btn.onclick = async () => {

                const id = btn.dataset.id;

                await fetch(
                    `${API_URL}/projetos/${id}`,
                    {
                        method: "DELETE"
                    }
                );

                atualizarTela();
            };

        });

}