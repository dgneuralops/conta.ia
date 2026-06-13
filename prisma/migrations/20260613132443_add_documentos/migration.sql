-- CreateEnum
CREATE TYPE "TipoDocumento" AS ENUM ('EXTRATO_BANCARIO', 'NOTA_FISCAL_ENTRADA', 'NOTA_FISCAL_SAIDA', 'COMPROVANTE_DESPESA', 'FOLHA_PAGAMENTO', 'CONTRATO', 'DECLARACAO', 'OUTRO');

-- CreateEnum
CREATE TYPE "StatusDocumento" AS ENUM ('PENDENTE', 'RECEBIDO', 'ANALISADO');

-- CreateTable
CREATE TABLE "Documento" (
    "id" TEXT NOT NULL,
    "nome" TEXT NOT NULL,
    "tipo" "TipoDocumento" NOT NULL DEFAULT 'OUTRO',
    "status" "StatusDocumento" NOT NULL DEFAULT 'PENDENTE',
    "observacao" TEXT,
    "fechamentoId" TEXT NOT NULL,
    "criadoEm" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "Documento_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Documento" ADD CONSTRAINT "Documento_fechamentoId_fkey" FOREIGN KEY ("fechamentoId") REFERENCES "Fechamento"("id") ON DELETE CASCADE ON UPDATE CASCADE;
