import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import bcrypt from "bcryptjs"
import { z } from "zod"

const schema = z.object({
  nomeEscritorio: z.string().min(2),
  nome: z.string().min(2),
  email: z.string().email(),
  senha: z.string().min(6),
})

export async function POST(req: Request) {
  const body = await req.json()
  const parsed = schema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: "Dados inválidos" }, { status: 400 })
  }

  const { nomeEscritorio, nome, email, senha } = parsed.data

  const existe = await db.usuario.findUnique({ where: { email } })
  if (existe) {
    return NextResponse.json({ error: "E-mail já cadastrado" }, { status: 400 })
  }

  const senhaHash = await bcrypt.hash(senha, 12)
  const trialEndsAt = new Date(Date.now() + 14 * 24 * 60 * 60 * 1000)

  await db.escritorio.create({
    data: {
      nome: nomeEscritorio,
      email,
      trialEndsAt,
      usuarios: {
        create: { nome, email, senha: senhaHash, papel: "DONO" },
      },
    },
  })

  return NextResponse.json({ ok: true })
}
