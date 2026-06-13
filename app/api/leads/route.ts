import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { z } from "zod"

const schema = z.object({
  email: z.string().email(),
  nome: z.string().optional(),
  origem: z.string().optional(),
})

export async function POST(req: Request) {
  const body = await req.json()
  const parsed = schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "Dados inválidos" }, { status: 400 })

  const lead = await db.lead.upsert({
    where: { email: parsed.data.email },
    update: {},
    create: {
      email: parsed.data.email,
      nome: parsed.data.nome,
      origem: parsed.data.origem ?? "direto",
    },
  })

  return NextResponse.json({ ok: true, id: lead.id })
}
