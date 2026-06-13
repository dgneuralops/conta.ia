import { executarAgente } from "@/lib/agentes/executor"
import { db } from "@/lib/db"
import { enviarMensagem } from "./evolution"

export async function processarMensagem(
  telefone: string,
  mensagem: string,
  escritorioId: string
) {
  const msg = await db.mensagemWhatsapp.create({
    data: { telefone, mensagem, escritorioId },
  })

  const resultado = await executarAgente({
    nomeAgente: "triagem-whatsapp",
    contexto: { escritorioId },
    mensagemUsuario: `Classifique e responda esta mensagem recebida no escritório:\n\n"${mensagem}"\n\nDe: ${telefone}`,
  })

  if (!resultado.ok) return

  const output = resultado.resultado ?? ""
  const urgencia = output.toLowerCase().includes("urgente") ? "URGENTE" : "ROTINA"

  const respostaMatch =
    output.match(/RESPOSTA:\s*([\s\S]*?)(?:\n\n|$)/i) ||
    output.match(/```(?:text)?\n?([\s\S]*?)```/)
  const respostaIa = respostaMatch?.[1]?.trim()

  await db.mensagemWhatsapp.update({
    where: { id: msg.id },
    data: { urgencia, respostaIa, processada: true },
  })

  if (urgencia === "ROTINA" && respostaIa) {
    await enviarMensagem(telefone, respostaIa)
  }
}
