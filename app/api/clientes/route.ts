import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { z } from "zod"

const schema = z.object({
  razaoSocial: z.string().min(2),
  nomeFantasia: z.string().optional(),
  cnpj: z.string().optional(),
  regime: z.enum(["SIMPLES_NACIONAL", "LUCRO_PRESUMIDO", "LUCRO_REAL", "MEI"]),
  email: z.string().email().optional().or(z.literal("")),
  telefone: z.string().optional(),
})

export async function GET() {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 })
  const escritorioId = (session.user as any).escritorioId

  const clientes = await db.cliente.findMany({
    where: { escritorioId, ativo: true },
    orderBy: { razaoSocial: "asc" },
    include: { _count: { select: { fechamentos: true } } },
  })

  return NextResponse.json(clientes)
}

export async function POST(req: Request) {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 })
  const escritorioId = (session.user as any).escritorioId

  const body = await req.json()
  const parsed = schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "Dados inválidos" }, { status: 400 })

  const data = { ...parsed.data, escritorioId }
  if (!data.email) delete (data as any).email

  const cliente = await db.cliente.create({ data })
  return NextResponse.json(cliente, { status: 201 })
}
