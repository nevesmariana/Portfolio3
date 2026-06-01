import * as services from "../services/projetosService.js";

export async function getProjetos(req, res) {
  const projetos = await services.listarProjetos();
  res.json(projetos);
}

export async function getProjetoById(req, res) {
  const projeto = await services.buscarProjeto(req.params.id);

  if (!projeto) {
    return res.status(404).json({
      erro: "Projeto não encontrado"
    });
  }

  res.json(projeto);
}

export async function postProjeto(req, res) {
  const projeto = await services.criarProjeto({
    titulo: req.body.titulo,
    descricao: req.body.descricao,
    link: req.body.link,
    img: `/uploads/${req.file.filename}`
  });
  res.status(201).json(projeto);
}

export async function patchProjeto(req, res) {
  const projeto = await services.atualizarProjeto(
    req.params.id,
    req.body
  );

  res.json(projeto);
}

export async function deleteProjeto(req, res) {
  await services.deletarProjeto(req.params.id);

  res.sendStatus(204);
}