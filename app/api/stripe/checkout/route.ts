import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { criarCheckoutSession, PLANOS } from "@/lib/stripe"

export async function POST(req: Request) {
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 })

  const { plano } = await req.json()
  if (!Object.keys(PLANOS).includes(plano)) {
    return NextResponse.json({ error: "Plano inválido" }, { status: 400 })
  }

  const checkout = await criarCheckoutSession(
    (session.user as any).escritorioId,
    session.user.email!,
    plano
  )

  return NextResponse.json({ url: checkout.url })
}
