import { anthropic } from "@/lib/anthropic"
import { getAgente } from "./agentes.config"

export interface ExecucaoInput {
  nomeAgente: string
  contexto: Record<string, unknown>
  mensagemUsuario: string
}

export interface ExecucaoOutput {
  ok: boolean
  resultado?: string
  erro?: string
  tokensUsados?: number
}

export async function executarAgente({
  nomeAgente,
  contexto,
  mensagemUsuario,
}: ExecucaoInput): Promise<ExecucaoOutput> {
  const agente = getAgente(nomeAgente)
  if (!agente) {
    return { ok: false, erro: `Agente '${nomeAgente}' não encontrado` }
  }

  const contextoStr = Object.entries(contexto)
    .map(([k, v]) => `${k}: ${JSON.stringify(v)}`)
    .join("\n")

  try {
    const response = await anthropic.messages.create({
      model: "claude-sonnet-4-6",
      max_tokens: 4096,
      system: agente.systemPrompt,
      messages: [
        {
          role: "user",
          content: `## Contexto do Cliente\n${contextoStr}\n\n## Solicitação\n${mensagemUsuario}`,
        },
      ],
    })

    const texto = response.content
      .filter((b) => b.type === "text")
      .map((b) => (b as any).text)
      .join("\n")

    return {
      ok: true,
      resultado: texto,
      tokensUsados: response.usage.input_tokens + response.usage.output_tokens,
    }
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    return { ok: false, erro: msg }
  }
}
