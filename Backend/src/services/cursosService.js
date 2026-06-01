import prisma from "../lib/prisma.js";

export async function listarCursos() {
  return await prisma.curso.findMany();
}

export async function buscarCurso(id) {
  return await prisma.curso.findUnique({
    where: {
      id: Number(id)
    }
  });
}

export async function criarCurso(data) {
  return await prisma.curso.create({
    data
  });
}

export async function atualizarCurso(id, data) {
  return await prisma.curso.update({
    where: {
      id: Number(id)
    },
    data
  });
}

export async function deletarCurso(id) {
  return await prisma.curso.delete({
    where: {
      id: Number(id)
    }
  });
}