"use client"
import { useState } from "react"
import { CheckCircle2, Circle, Loader2, XCircle, ChevronDown, ChevronRight, Bot, Play } from "lucide-react"

interface Passo {
  id: string
  numero: number
  nome: string
  agente: string
  status: "PENDENTE" | "EXECUTANDO" | "CONCLUIDO" | "COM_ERRO" | "PULADO"
  output?: string | null
}

interface Props {
  fechamentoId: string
  passos: Passo[]
  onAtualizar: () => void
}

const AGENTE_DESC: Record<string, string> = {
  "documentos-pendentes": "Lista o que o cliente precisa enviar e gera cobrança automática",
  "cadastro-nf": "Classifica cada nota fiscal com CFOP, CST e retenções corretas",
  "apuracao-simples-nacional": "Calcula DAS com alíquota efetiva e RBT12",
  "irpj-csll": "Apura IRPJ e CSLL com LALUR e adições/exclusões",
  "conciliacao-bancaria": "Faz o match extrato × razão contábil, identifica pendências",
  "conferencia-guia": "Cruza guias geradas com o apurado — detecta divergências antes do envio",
  "relatorio-mensal": "Gera relatório executivo para o cliente (linguagem de empresário)",
  "follow-up-cliente": "Gera mensagem de entrega com resumo das obrigações",
}

export function PipelineStepper({ fechamentoId, passos, onAtualizar }: Props) {
  const [executando, setExecutando] = useState<number | null>(null)
  const [expandido, setExpandido] = useState<number | null>(null)

  async function executarPasso(numero: number) {
    setExecutando(numero)
    await fetch(`/api/fechamento/${fechamentoId}/pipeline`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ passoNumero: numero }),
    })
    setExecutando(null)
    onAtualizar()
  }

  const concluidos = passos.filter((p) => p.status === "CONCLUIDO").length
  const total = passos.length
  const pct = total > 0 ? Math.round((concluidos / total) * 100) : 0

  return (
    <div>
      {/* Progress bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono text-xs text-[#111]/40">PROGRESSO DO FECHAMENTO</span>
          <span className="font-mono text-xs font-bold text-[#111]">{concluidos}/{total} passos</span>
        </div>
        <div className="h-2 bg-[#111]/10 w-full">
          <div
            className="h-2 bg-[#111] transition-all duration-500"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      {/* Steps */}
      <div className="space-y-2">
        {passos.map((passo) => {
          const isConcluido = passo.status === "CONCLUIDO"
          const isErro = passo.status === "COM_ERRO"
          const isExecutando = executando === passo.numero
          const isAberto = expandido === passo.numero
          const desc = AGENTE_DESC[passo.agente] ?? passo.agente

          return (
            <div
              key={passo.id}
              className={`border overflow-hidden transition-all ${
                isConcluido ? "border-[#111]/20 bg-[#dce7dc]/30" :
                isErro ? "border-red-200 bg-red-50" :
                "border-[#111]/10 bg-white"
              }`}
            >
              {/* Header do passo */}
              <div
                className="flex items-center gap-4 p-4 cursor-pointer select-none"
                onClick={() => passo.output && setExpandido(isAberto ? null : passo.numero)}
              >
                {/* Ícone de status */}
                <div className="flex-shrink-0">
                  {isConcluido ? (
                    <CheckCircle2 size={20} className="text-[#111]" />
                  ) : isErro ? (
                    <XCircle size={20} className="text-red-500" />
                  ) : isExecutando ? (
                    <Loader2 size={20} className="text-[#111] animate-spin" />
                  ) : (
                    <Circle size={20} className="text-[#111]/20" />
                  )}
                </div>

                {/* Número + nome */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="font-mono text-xs text-[#111]/30">{String(passo.numero).padStart(2, "0")}</span>
                    <span className={`font-bold text-sm ${isConcluido ? "text-[#111]" : "text-[#111]/60"}`}>
                      {passo.nome}
                    </span>
                    {isConcluido && (
                      <span className="font-mono text-xs bg-[#111] text-white px-1.5 py-0.5">OK</span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Bot size={11} className="text-[#111]/30" />
                    <span className="font-mono text-xs text-[#111]/30">{desc}</span>
                  </div>
                </div>

                {/* Ação */}
                <div className="flex items-center gap-2 flex-shrink-0">
                  {passo.status === "PENDENTE" && (
                    <button
                      onClick={(e) => { e.stopPropagation(); executarPasso(passo.numero) }}
                      disabled={executando !== null}
                      className="flex items-center gap-1.5 bg-[#111] text-white font-mono text-xs font-bold px-4 py-2 hover:bg-[#333] transition-colors disabled:opacity-40"
                    >
                      <Play size={11} />
                      {isExecutando ? "EXECUTANDO..." : "EXECUTAR AGENTE"}
                    </button>
                  )}
                  {passo.output && (
                    <button
                      onClick={(e) => { e.stopPropagation(); setExpandido(isAberto ? null : passo.numero) }}
                      className="text-[#111]/40 hover:text-[#111] transition-colors"
                    >
                      {isAberto ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                    </button>
                  )}
                </div>
              </div>

              {/* Output expandido */}
              {isAberto && passo.output && (
                <div className="border-t border-[#111]/10 bg-[#111] p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <Bot size={12} className="text-[#dce7dc]" />
                    <span className="font-mono text-xs text-[#dce7dc]">OUTPUT DO AGENTE — {passo.agente}</span>
                  </div>
                  <pre className="text-xs text-white/80 font-mono whitespace-pre-wrap overflow-auto max-h-80 leading-relaxed">
                    {passo.output}
                  </pre>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
