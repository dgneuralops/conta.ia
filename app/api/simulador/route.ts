import { NextResponse } from "next/server"
import { executarAgente } from "@/lib/agentes/executor"
import { db } from "@/lib/db"
import { enviarEmailBoasVindas } from "@/lib/resend"
import { z } from "zod"

const schema = z.object({
  razaoSocial: z.string().min(2),
  regime: z.enum(["SIMPLES_NACIONAL", "LUCRO_PRESUMIDO", "LUCRO_REAL", "MEI"]),
  faturamentoAnual: z.number().positive(),
  atividade: z.string().min(3),
  email: z.string().email(),
  nome: z.string().optional(),
})

export async function POST(req: Request) {
  const body = await req.json()
  const parsed = schema.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: "Dados inválidos" }, { status: 400 })

  const { razaoSocial, regime, faturamentoAnual, atividade, email, nome } = parsed.data

  await db.lead.upsert({
    where: { email },
    update: {},
    create: { email, nome, origem: "simulador-cbs-ibs" },
  })

  const resultado = await executarAgente({
    nomeAgente: "reforma-tributaria-cbs-ibs",
    contexto: { razaoSocial, regime, faturamentoAnual, atividade },
    mensagemUsuario: `Simule o impacto da Reforma Tributária (CBS/IBS) para esta empresa:
- Razão Social: ${razaoSocial}
- Regime atual: ${regime}
- Faturamento anual: R$ ${faturamentoAnual.toLocaleString("pt-BR")}
- Atividade: ${atividade}

Entregue: simulação paralela regime atual × CBS/IBS por ano de transição 2026-2032, identificação de regime diferenciado aplicável e plano de adequação resumido.`,
  })

  if (resultado.ok) {
    enviarEmailBoasVindas(email, nome).catch(console.error)
  }

  return NextResponse.json({
    ok: resultado.ok,
    resultado: resultado.resultado,
    erro: resultado.erro,
  })
}
