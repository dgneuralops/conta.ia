import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { executarAgente } from "@/lib/agentes/executor"
import { PIPELINE_STEPS, resolverAgente, type ClienteContexto } from "@/lib/agentes/pipeline"

export async function POST(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const session = await auth()
  if (!session?.user) return NextResponse.json({ error: "Não autenticado" }, { status: 401 })

  const { passoNumero } = await req.json()

  const fechamento = await db.fechamento.findUnique({
    where: { id },
    include: { cliente: true, passos: true },
  })

  if (!fechamento) return NextResponse.json({ error: "Fechamento não encontrado" }, { status: 404 })

  const passo = fechamento.passos.find((p) => p.numero === passoNumero)
  if (!passo) return NextResponse.json({ error: "Passo não encontrado" }, { status: 404 })

  const stepConfig = PIPELINE_STEPS.find((s) => s.numero === passoNumero)!
  const ctx: ClienteContexto = {
    razaoSocial: fechamento.cliente.razaoSocial,
    cnpj: fechamento.cliente.cnpj ?? undefined,
    regime: fechamento.cliente.regime,
    competencia: fechamento.competencia,
    telefone: fechamento.cliente.telefone ?? undefined,
  }

  const nomeAgente = resolverAgente(stepConfig, ctx)
  const mensagem = stepConfig.gerarMensagem(ctx)

  await db.passoPipeline.update({
    where: { id: passo.id },
    data: { status: "EXECUTANDO", agente: nomeAgente, iniciadoEm: new Date() },
  })

  const resultado = await executarAgente({
    nomeAgente,
    contexto: {
      razaoSocial: ctx.razaoSocial,
      cnpj: ctx.cnpj,
      regime: ctx.regime,
      competencia: ctx.competencia,
    },
    mensagemUsuario: mensagem,
  })

  await db.passoPipeline.update({
    where: { id: passo.id },
    data: {
      status: resultado.ok ? "CONCLUIDO" : "COM_ERRO",
      output: resultado.resultado,
      erro: resultado.erro,
      concluidoEm: new Date(),
    },
  })

  const todosPassos = await db.passoPipeline.findMany({ where: { fechamentoId: id } })
  const todosConcluidos = todosPassos.every((p) => p.status === "CONCLUIDO" || p.status === "PULADO")
  const algumErro = todosPassos.some((p) => p.status === "COM_ERRO")

  await db.fechamento.update({
    where: { id },
    data: {
      status: todosConcluidos ? "CONCLUIDO" : algumErro ? "COM_ERRO" : "EM_ANDAMENTO",
      concluidoEm: todosConcluidos ? new Date() : undefined,
    },
  })

  return NextResponse.json({ ok: resultado.ok, output: resultado.resultado, erro: resultado.erro })
}
