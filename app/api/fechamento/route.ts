import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { PIPELINE_STEPS } from "@/lib/agentes/pipeline"
import { z } from "zod"

const schema = z.object({
  clienteId: z.string(),
  competencia: z.string().regex(/^\d{4}-\d{2}$/),
})

export async function POST(req: Request) {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 })

  const body = await req.json()
  const parsed = schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "Dados inválidos" }, { status: 400 })

  const { clienteId, competencia } = parsed.data

  const fechamento = await db.fechamento.create({
    data: {
      clienteId,
      competencia,
      status: "PENDENTE",
      passos: {
        create: PIPELINE_STEPS.map((s) => ({
          numero: s.numero,
          nome: s.nome,
          agente: typeof s.agente === "string" ? s.agente : "a-definir",
          status: "PENDENTE",
        })),
      },
    },
    include: { passos: true },
  })

  return NextResponse.json(fechamento, { status: 201 })
}

export async function GET() {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 })
  const escritorioId = (session.user as any).escritorioId

  const fechamentos = await db.fechamento.findMany({
    where: { cliente: { escritorioId } },
    include: { cliente: { select: { razaoSocial: true } }, passos: true },
    orderBy: { criadoEm: "desc" },
    take: 50,
  })

  return NextResponse.json(fechamentos)
}
