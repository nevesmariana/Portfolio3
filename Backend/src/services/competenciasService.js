import prisma from "../lib/prisma.js";

export async function listarCompetencias() {
  return await prisma.competencia.findMany();
}

export async function buscarCompetencia(id) {
  return await prisma.competencia.findUnique({
    where: {
      id: Number(id)
    }
  });
}

export async function criarCompetencia(data) {
  return await prisma.competencia.create({
    data
  });
}

export async function atualizarCompetencia(id, data) {
  return await prisma.competencia.update({
    where: {
      id: Number(id)
    },
    data
  });
}

export async function deletarCompetencia(id) {
  return await prisma.competencia.delete({
    where: {
      id: Number(id)
    }
  });
}