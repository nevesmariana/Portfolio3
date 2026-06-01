import prisma from "../lib/prisma.js";

export async function listarFormacoes() {
  return await prisma.formacao.findMany();
}

export async function buscarFormacao(id) {
  return await prisma.formacao.findUnique({
    where: {
      id: Number(id)
    }
  });
}

export async function criarFormacao(data) {
  return await prisma.formacao.create({
    data
  });
}

export async function atualizarFormacao(id, data) {
  return await prisma.formacao.update({
    where: {
      id: Number(id)
    },
    data
  });
}

export async function deletarFormacao(id) {
  return await prisma.formacao.delete({
    where: {
      id: Number(id)
    }
  });
}