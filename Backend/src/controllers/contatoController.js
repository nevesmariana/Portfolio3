import * as services from "../services/contatoService.js";

export async function getLinks(req, res) {
  const links = await services.listarLinks();
  res.json(links);
}

export async function getLinkById(req, res) {
  const link = await services.buscarLink(req.params.id);

  if (!link) {
    return res.status(404).json({
      erro: "Contato não encontrado"
    });
  }

  res.json(link);
}

export async function postLink(req, res) {
  const link = await services.criarLink(req.body);

  res.status(201).json(link);
}

export async function patchLink(req, res) {
  const link = await services.atualizarLink(
    req.params.id,
    req.body
  );

  res.json(link);
}

export async function deleteLink(req, res) {
  await services.deletarLink(req.params.id);

  res.sendStatus(204);
}