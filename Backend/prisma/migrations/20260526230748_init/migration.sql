/*
  Warnings:

  - Added the required column `tipo` to the `Formacao` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Formacao" ADD COLUMN     "tipo" TEXT NOT NULL;
