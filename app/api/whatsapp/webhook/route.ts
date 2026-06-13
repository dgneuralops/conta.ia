import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { processarMensagem } from "@/lib/whatsapp/triage"

export async function POST(req: Request) {
  const body = await req.json()

  if (body.event !== "messages.upsert") return NextResponse.json({ ok: true })

  const msg = body.data?.message
  if (!msg || msg.key?.fromMe) return NextResponse.json({ ok: true })

  const telefone = msg.key?.remoteJid?.replace("@s.whatsapp.net", "") ?? ""
  const texto =
    msg.message?.conversation ||
    msg.message?.extendedTextMessage?.text ||
    ""

  if (!texto || !telefone) return NextResponse.json({ ok: true })

  const escritorio = await db.escritorio.findFirst({ where: { ativo: true } })
  if (!escritorio) return NextResponse.json({ ok: true })

  processarMensagem(telefone, texto, escritorio.id).catch(console.error)

  return NextResponse.json({ ok: true })
}
