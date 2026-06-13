import { Resend } from "resend"

export const resend = new Resend(process.env.RESEND_API_KEY)

export async function enviarEmailBoasVindas(email: string, nome?: string) {
  if (!process.env.RESEND_API_KEY || process.env.RESEND_API_KEY === "re_placeholder") {
    console.warn("Resend not configured — skipping email")
    return null
  }

  await resend.emails.send({
    from: process.env.RESEND_FROM!,
    to: email,
    subject: "Seu relatório da Reforma Tributária está pronto — ContaIA",
    html: `
      <div style="font-family:sans-serif;max-width:600px;margin:0 auto;">
        <h1 style="font-size:24px;font-weight:900;margin-bottom:8px;">ContaIA</h1>
        <p>Olá${nome ? ` ${nome}` : ""}!</p>
        <p>Obrigado por usar o simulador da Reforma Tributária CBS/IBS.</p>
        <p>Você tem <strong>14 dias grátis</strong> para testar todas as funcionalidades do ContaIA — o copiloto de IA para escritórios contábeis.</p>
        <a href="${process.env.NEXT_PUBLIC_APP_URL}/cadastro"
           style="display:inline-block;background:#111;color:#fff;padding:12px 24px;text-decoration:none;font-weight:bold;margin-top:16px;">
          Ativar 14 dias grátis →
        </a>
      </div>
    `,
  })
}
