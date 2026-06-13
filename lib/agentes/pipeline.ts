export interface ClienteContexto {
  razaoSocial: string
  cnpj?: string
  regime: string
  competencia: string
  telefone?: string
}

export interface PipelineStep {
  numero: number
  nome: string
  agente: string | ((ctx: ClienteContexto) => string)
  gerarMensagem: (ctx: ClienteContexto) => string
}

export const PIPELINE_STEPS: PipelineStep[] = [
  {
    numero: 1,
    nome: "Coleta de Documentos",
    agente: "documentos-pendentes",
    gerarMensagem: (ctx) =>
      `Gere a lista de documentos pendentes para o fechamento de ${ctx.competencia} do cliente ${ctx.razaoSocial} (${ctx.regime}). Inclua régua de cobrança para envio via WhatsApp.`,
  },
  {
    numero: 2,
    nome: "Cadastro de NFs",
    agente: "cadastro-nf",
    gerarMensagem: (ctx) =>
      `Gere o checklist de classificação de notas fiscais para ${ctx.razaoSocial} competência ${ctx.competencia}. Regime: ${ctx.regime}.`,
  },
  {
    numero: 3,
    nome: "Apuração Tributária",
    agente: (ctx) =>
      ctx.regime === "SIMPLES_NACIONAL" || ctx.regime === "MEI"
        ? "apuracao-simples-nacional"
        : "irpj-csll",
    gerarMensagem: (ctx) =>
      `Inicie a apuração tributária de ${ctx.competencia} para ${ctx.razaoSocial}. CNPJ: ${ctx.cnpj ?? "não informado"}. Regime: ${ctx.regime}. Solicite os dados necessários de forma estruturada.`,
  },
  {
    numero: 4,
    nome: "Conciliação Bancária",
    agente: "conciliacao-bancaria",
    gerarMensagem: (ctx) =>
      `Gere o roteiro de conciliação bancária para ${ctx.razaoSocial} competência ${ctx.competencia}. Inclua checklist de conferência e lista de pendências comuns.`,
  },
  {
    numero: 5,
    nome: "Conferência de Guias",
    agente: "conferencia-guia",
    gerarMensagem: (ctx) =>
      `Gere o checklist de conferência cruzada de todas as guias tributárias de ${ctx.competencia} para ${ctx.razaoSocial} (${ctx.regime}). Inclua todos os tributos aplicáveis ao regime.`,
  },
  {
    numero: 6,
    nome: "Relatório Mensal",
    agente: "relatorio-mensal",
    gerarMensagem: (ctx) =>
      `Gere o template de relatório mensal executivo de ${ctx.competencia} para ${ctx.razaoSocial}. Inclua espaços para KPIs, alertas e próximos passos. Linguagem para o empresário, não técnica.`,
  },
  {
    numero: 7,
    nome: "Entrega ao Cliente",
    agente: "follow-up-cliente",
    gerarMensagem: (ctx) =>
      `Gere a mensagem de entrega do fechamento de ${ctx.competencia} para o cliente ${ctx.razaoSocial}${ctx.telefone ? ` (${ctx.telefone})` : ""}. Inclua resumo dos principais pontos e próximas obrigações.`,
  },
]

export function resolverAgente(step: PipelineStep, ctx: ClienteContexto): string {
  if (typeof step.agente === "function") return step.agente(ctx)
  return step.agente
}
