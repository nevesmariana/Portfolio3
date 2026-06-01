import * as services from "../services/cursosService.js";

export async function getCursos(req, res) {
  const cursos = await services.listarCursos();
  res.json(cursos);
}

export async function getCursoById(req, res) {
  const curso = await services.buscarCurso(req.params.id);

  if (!curso) {
    return res.status(404).json({
      erro: "Curso não encontrado"
    });
  }

  res.json(curso);
}

export async function postCurso(req, res) {
  console.log(req.body);
  console.log(req.file);
  const curso = await services.criarCurso({
    titulo: req.body.titulo,
    descricao: req.body.descricao,
    link: `/uploads/${req.file.filename}`
  });
  res.status(201).json(curso);
}

export async function patchCurso(req, res) {
  const curso = await services.atualizarCurso(
    req.params.id,
    req.body
  );

  res.json(curso);
}

export async function deleteCurso(req, res) {
  await services.deletarCurso(req.params.id);

  res.sendStatus(204);
}