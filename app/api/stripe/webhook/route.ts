import { NextResponse } from "next/server"
import { stripe } from "@/lib/stripe"
import { db } from "@/lib/db"
import type { Plano } from "@prisma/client"

const PRICE_TO_PLANO: Record<string, Plano> = {
  [process.env.STRIPE_PRICE_SOLO!]: "SOLO",
  [process.env.STRIPE_PRICE_PRO!]: "PRO",
  [process.env.STRIPE_PRICE_ENTERPRISE!]: "ENTERPRISE",
}

export async function POST(req: Request) {
  const body = await req.text()
  const sig = req.headers.get("stripe-signature")!

  let event: ReturnType<typeof stripe.webhooks.constructEvent>
  try {
    event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!)
  } catch {
    return NextResponse.json({ error: "Webhook inválido" }, { status: 400 })
  }

  if (
    event.type === "customer.subscription.created" ||
    event.type === "customer.subscription.updated"
  ) {
    const sub = event.data.object as any
    const escritorioId = sub.metadata?.escritorioId
    const priceId = sub.items.data[0]?.price?.id
    const plano = PRICE_TO_PLANO[priceId]

    if (escritorioId && plano) {
      await db.escritorio.update({
        where: { id: escritorioId },
        data: {
          plano,
          stripeSubscriptionId: sub.id,
          stripeCustomerId: sub.customer,
          ativo: sub.status === "active" || sub.status === "trialing",
        },
      })
    }
  }

  if (event.type === "customer.subscription.deleted") {
    const sub = event.data.object as any
    const escritorioId = sub.metadata?.escritorioId
    if (escritorioId) {
      await db.escritorio.update({
        where: { id: escritorioId },
        data: { ativo: false },
      })
    }
  }

  return NextResponse.json({ ok: true })
}
