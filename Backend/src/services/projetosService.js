import prisma from "../lib/prisma.js";

export async function listarProjetos() {
  return await prisma.projeto.findMany();
}

export async function buscarProjeto(id) {
  return await prisma.projeto.findUnique({
    where: {
      id: Number(id)
    }
  });
}

export async function criarProjeto(data) {
  return await prisma.projeto.create({
    data
  });
}

export async function atualizarProjeto(id, data) {
  return await prisma.projeto.update({
    where: {
      id: Number(id)
    },
    data
  });
}

export async function deletarProjeto(id) {
  return await prisma.projeto.delete({
    where: {
      id: Number(id)
    }
  });
}