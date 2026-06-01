const API_URL =
    "http://localhost:3000";

export function renderizarCompetencias(
    competencias,
    admin = false
) {

    const container =
        document.getElementById(
            "competencias-container"
        );

    if (!container) return;

    const hardSkills =
        competencias.filter(
            item => item.tipo === "hard"
        );

    const softSkills =
        competencias.filter(
            item => item.tipo === "soft"
        );

    container.innerHTML = `

        <div class="col-lg-6 col-md-12">

            <h2 class="text-center mb-4">
                Hard Skills
            </h2>

            <div class="skills-badges">

                ${hardSkills.map(skill => `

                    <div class="position-relative d-inline-block">

                        <img
                            src="${skill.image}"
                            alt="${skill.nome}"
                        >

                        ${admin ? `

                            <button
                                class="btn btn-danger btn-sm position-absolute top-0 end-0"
                                onclick="deletarCompetencia(${skill.id})">

                                X

                            </button>

                        ` : ""}

                    </div>

                `).join("")}

            </div>

        </div>

        <div class="col-lg-6 col-md-12 text-center">

            <h2 class="mb-4">
                Soft Skills
            </h2>

            <ul class="soft-list">

                ${softSkills.map(skill => `

                    <li class="mb-2">

                        - ${skill.nome}

                        ${admin ? `

                            <button
                                class="btn btn-danger btn-sm ms-2"
                                onclick="deletarCompetencia(${skill.id})">

                                X

                            </button>

                        ` : ""}

                    </li>

                `).join("")}

            </ul>

        </div>
    `;

    configurarFormulario(admin);
}

async function deletarCompetencia(id) {

    await fetch(

        `${API_URL}/competencias/${id}`,

        {
            method: "DELETE"
        }
    );

    location.reload();
}

window.deletarCompetencia =
    deletarCompetencia;

function configurarFormulario(admin) {

    const botao =
        document.getElementById(
            "toggleCompetenciaFormBtn"
        );

    const wrapper =
        document.getElementById(
            "formCompetenciaWrapper"
        );

    if (!admin) {

        botao.style.display = "none";

        wrapper.style.display = "none";

        return;
    }

    botao.style.display = "inline-block";

    botao.onclick = () => {

        wrapper.style.display =

            wrapper.style.display === "none"

                ? "block"

                : "none";
    };

    const form =
        document.getElementById(
            "formCompetencia"
        );

    form.onsubmit = async (e) => {

        e.preventDefault();

        const tipo =
            document.getElementById(
                "tipoCompetencia"
            ).value;

        const nome =
            document.getElementById(
                "nomeCompetencia"
            ).value;

        const image =
            document.getElementById(
                "imageCompetencia"
            ).value;

        await fetch(
            `${API_URL}/competencias`,

            {
                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body: JSON.stringify({
                    tipo,
                    nome,
                    image
                })
            }
        );

        form.reset();

        location.reload();
    };
}