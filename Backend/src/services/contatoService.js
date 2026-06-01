import prisma from "../lib/prisma.js";

export async function listarLinks() {
  return await prisma.contato.findMany();
}

export async function buscarLink(id) {
  return await prisma.contato.findUnique({
    where: {
      id: Number(id)
    }
  });
}

export async function criarLink(data) {
  return await prisma.contato.create({
    data
  });
}

export async function atualizarLink(id, data) {
  return await prisma.contato.update({
    where: {
      id: Number(id)
    },
    data
  });
}

export async function deletarLink(id) {
  return await prisma.contato.delete({
    where: {
      id: Number(id)
    }
  });
}