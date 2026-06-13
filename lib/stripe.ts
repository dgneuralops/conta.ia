import Stripe from "stripe"

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-05-27.dahlia",
})

export const PLANOS = {
  SOLO: {
    priceId: process.env.STRIPE_PRICE_SOLO!,
    nome: "Solo",
    limiteClientes: 30,
    valor: 297,
  },
  PRO: {
    priceId: process.env.STRIPE_PRICE_PRO!,
    nome: "Pro",
    limiteClientes: 100,
    valor: 697,
  },
  ENTERPRISE: {
    priceId: process.env.STRIPE_PRICE_ENTERPRISE!,
    nome: "Enterprise",
    limiteClientes: 999999,
    valor: 1497,
  },
} as const

export async function criarCheckoutSession(
  escritorioId: string,
  email: string,
  plano: keyof typeof PLANOS
) {
  const p = PLANOS[plano]

  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    customer_email: email,
    line_items: [{ price: p.priceId, quantity: 1 }],
    subscription_data: {
      trial_period_days: 14,
      metadata: { escritorioId },
    },
    metadata: { escritorioId },
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?checkout=ok`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/configuracoes`,
  })

  return session
}
