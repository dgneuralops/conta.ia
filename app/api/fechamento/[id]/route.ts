import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 })

  const fechamento = await db.fechamento.findUnique({
    where: { id },
    include: {
      cliente: { select: { razaoSocial: true, regime: true, cnpj: true, telefone: true } },
      passos: { orderBy: { numero: "asc" } },
    },
  })

  if (!fechamento) return NextResponse.json({ error: "Não encontrado" }, { status: 404 })
  return NextResponse.json(fechamento)
}
