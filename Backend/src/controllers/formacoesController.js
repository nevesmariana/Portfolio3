import * as services from "../services/formacoesService.js";

export async function getFormacoes(req, res) {
  const formacoes = await services.listarFormacoes();
  res.json(formacoes);
}

export async function getFormacaoById(req, res) {
  const formacao = await services.buscarFormacao(req.params.id);

  if (!formacao) {
    return res.status(404).json({
      erro: "Formação não encontrada"
    });
  }

  res.json(formacao);
}

export async function postFormacao(req, res) {
  try {
    console.log("BODY RECEBIDO:", req.body);
    const formacao = await services.criarFormacao(req.body);
    res.status(201).json(formacao);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      erro: error.message
    });
  }
}

export async function patchFormacao(req, res) {
  const formacao = await services.atualizarFormacao(
    req.params.id,
    req.body
  );

  res.json(formacao);
}

export async function deleteFormacao(req, res) {
  await services.deletarFormacao(req.params.id);

  res.sendStatus(204);
}