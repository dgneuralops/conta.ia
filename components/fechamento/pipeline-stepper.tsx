"use client"
import { useState } from "react"
import { CheckCircle, Circle, Loader2, XCircle, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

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

  const icons: Record<string, React.ReactNode> = {
    PENDENTE: <Circle size={20} className="text-gray-300" />,
    EXECUTANDO: <Loader2 size={20} className="text-blue-500 animate-spin" />,
    CONCLUIDO: <CheckCircle size={20} className="text-green-500" />,
    COM_ERRO: <XCircle size={20} className="text-red-500" />,
    PULADO: <ChevronRight size={20} className="text-gray-400" />,
  }

  return (
    <div className="space-y-2">
      {passos.map((passo) => (
        <div
          key={passo.id}
          className={cn(
            "border rounded-xl overflow-hidden transition-all",
            passo.status === "CONCLUIDO" ? "border-green-200 bg-green-50" :
            passo.status === "COM_ERRO" ? "border-red-200 bg-red-50" :
            passo.status === "EXECUTANDO" ? "border-blue-200 bg-blue-50" :
            "border-gray-200 bg-white"
          )}
        >
          <div
            className="flex items-center gap-4 p-4 cursor-pointer"
            onClick={() => setExpandido(expandido === passo.numero ? null : passo.numero)}
          >
            {icons[passo.status]}
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-gray-400">{String(passo.numero).padStart(2, "0")}</span>
                <span className="font-semibold">{passo.nome}</span>
              </div>
              <span className="font-mono text-xs text-gray-400">{passo.agente}</span>
            </div>
            {passo.status === "PENDENTE" && (
              <Button
                size="sm"
                onClick={(e) => { e.stopPropagation(); executarPasso(passo.numero) }}
                disabled={executando !== null}
                className="bg-black text-white hover:bg-gray-800 font-mono text-xs"
              >
                {executando === passo.numero ? "EXECUTANDO..." : "EXECUTAR →"}
              </Button>
            )}
          </div>
          {expandido === passo.numero && passo.output && (
            <div className="px-4 pb-4 border-t border-gray-100">
              <pre className="text-xs bg-white rounded-lg p-3 overflow-auto max-h-64 whitespace-pre-wrap font-mono text-gray-700">
                {passo.output}
              </pre>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}
