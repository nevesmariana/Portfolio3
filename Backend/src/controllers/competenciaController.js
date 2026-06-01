import * as services from "../services/competenciasService.js";

export async function getCompetencias(req, res) {
  const competencias = await services.listarCompetencias();
  res.json(competencias);
}

export async function getCompetenciaById(req, res) {
  const competencia = await services.buscarCompetencia(req.params.id);

  if (!competencia) {
    return res.status(404).json({
      erro: "Competência não encontrada"
    });
  }

  res.json(competencia);
}

export async function postCompetencia(req, res) {
  const competencia = await services.criarCompetencia(req.body);

  res.status(201).json(competencia);
}

export async function patchCompetencia(req, res) {
  const competencia = await services.atualizarCompetencia(
    req.params.id,
    req.body
  );

  res.json(competencia);
}

export async function deleteCompetencia(req, res) {
  await services.deletarCompetencia(req.params.id);

  res.sendStatus(204);
}