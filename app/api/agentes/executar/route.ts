import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { executarAgente } from "@/lib/agentes/executor"
import { z } from "zod"

const schema = z.object({
  nomeAgente: z.string(),
  contexto: z.record(z.string(), z.unknown()),
  mensagemUsuario: z.string(),
})

export async function POST(req: Request) {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 })

  const body = await req.json()
  const parsed = schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "Dados inválidos" }, { status: 400 })

  const resultado = await executarAgente(parsed.data)
  return NextResponse.json(resultado)
}
