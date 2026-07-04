/*
  Warnings:

  - A unique constraint covering the columns `[nome,familyId]` on the table `Membro` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `familyId` to the `Membro` table without a default value. This is not possible if the table is not empty.
  - Added the required column `updatedAt` to the `Membro` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Membro" ADD COLUMN     "familyId" TEXT NOT NULL,
ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- CreateTable
CREATE TABLE "Family" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Family_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Membro_nome_familyId_key" ON "Membro"("nome", "familyId");

-- AddForeignKey
ALTER TABLE "Membro" ADD CONSTRAINT "Membro_familyId_fkey" FOREIGN KEY ("familyId") REFERENCES "Family"("id") ON DELETE CASCADE ON UPDATE CASCADE;
