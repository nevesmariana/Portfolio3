export function renderizarCertificados(certificados, admin) {
    const container = document.getElementById("cursos-container");
    if (!container) return;

    container.innerHTML = certificados.map(c => `
        <div class="col-md-5 mb-4">
            <div class="card shadow-sm border-0 p-3 h-100 text-center" style="border-radius: 15px;">
                <div class="card-body d-flex flex-column">
                    <h5 class="fw-bold mb-1">${c.titulo}</h5>
                    <p class="text-muted small mb-4">${c.descricao}</p>
                    <a
    href="http://localhost:3000${c.link}"
    target="_blank"
    class="btn btn-custom w-100 mt-auto">
    Ver Certificado
</a>

${admin ? `
    <button
        class="btn btn-danger btn-sm mt-2 deletar-curso"
        data-id="${c.id}">
        Excluir
    </button>
` : ""}
                </div>
            </div>
        </div>
    `).join("");
}

const API_URL = "http://localhost:3000";

export function configurarCertificados(admin, atualizarTela) {

    const btn = document.getElementById("toggleCursoFormBtn");
    const wrapper = document.getElementById("formCursoWrapper");
    const form = document.getElementById("formCurso");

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
            document.getElementById("cursoTitulo").value;

        const descricao =
            document.getElementById("cursoDescricao").value;

        const pdf =
            document.getElementById("cursoPdf").files[0];

        const formData = new FormData();

        formData.append("titulo", titulo);
        formData.append("descricao", descricao);
        formData.append("pdf", pdf);

        await fetch(`${API_URL}/cursos`, {
            method: "POST",
            body: formData
        });

        form.reset();

        wrapper.style.display = "none";

        atualizarTela();
    };

    document
        .querySelectorAll(".deletar-curso")
        .forEach(btn => {

            btn.onclick = async () => {

                const id = btn.dataset.id;

                await fetch(
                    `${API_URL}/cursos/${id}`,
                    {
                        method: "DELETE"
                    }
                );

                atualizarTela();
            };
        });
}