import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { z } from "zod"

const criarSchema = z.object({
  nome: z.string().min(1),
  tipo: z.enum([
    "EXTRATO_BANCARIO", "NOTA_FISCAL_ENTRADA", "NOTA_FISCAL_SAIDA",
    "COMPROVANTE_DESPESA", "FOLHA_PAGAMENTO", "CONTRATO", "DECLARACAO", "OUTRO",
  ]),
  observacao: z.string().optional(),
})

const atualizarSchema = z.object({
  id: z.string(),
  status: z.enum(["PENDENTE", "RECEBIDO", "ANALISADO"]),
})

export async function GET(_req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 })
  const { id } = await params

  const docs = await db.documento.findMany({
    where: { fechamentoId: id },
    orderBy: [{ status: "asc" }, { criadoEm: "asc" }],
  })
  return NextResponse.json(docs)
}

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 })
  const { id } = await params

  const body = await req.json()
  const parsed = criarSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "Dados inválidos" }, { status: 400 })

  const doc = await db.documento.create({
    data: { ...parsed.data, fechamentoId: id },
  })
  return NextResponse.json(doc, { status: 201 })
}

export async function PATCH(req: Request) {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 })

  const body = await req.json()
  const parsed = atualizarSchema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "Dados inválidos" }, { status: 400 })

  const doc = await db.documento.update({
    where: { id: parsed.data.id },
    data: { status: parsed.data.status },
  })
  return NextResponse.json(doc)
}

export async function DELETE(req: Request) {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 })

  const { id } = await req.json()
  await db.documento.delete({ where: { id } })
  return NextResponse.json({ ok: true })
}
