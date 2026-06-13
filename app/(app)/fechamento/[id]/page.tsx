"use client"
import { useEffect, useState, useCallback } from "react"
import { PipelineStepper } from "@/components/fechamento/pipeline-stepper"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const STATUS_LABEL: Record<string, string> = {
  PENDENTE: "Pendente",
  EM_ANDAMENTO: "Em andamento",
  CONCLUIDO: "Concluído",
  COM_ERRO: "Com erro",
}

export default function FechamentoDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const [id, setId] = useState<string | null>(null)
  const [fechamento, setFechamento] = useState<any>(null)

  useEffect(() => {
    params.then(({ id: resolvedId }) => setId(resolvedId))
  }, [params])

  const carregar = useCallback(async () => {
    if (!id) return
    const res = await fetch(`/api/fechamento/${id}`)
    const data = await res.json()
    setFechamento(data)
  }, [id])

  useEffect(() => { carregar() }, [carregar])

  if (!fechamento) return <div className="p-8 text-gray-500 font-mono text-sm">Carregando...</div>

  return (
    <div className="p-8 max-w-3xl">
      <div className="mb-6">
        <p className="font-mono text-sm text-gray-400 mb-1">/// pipeline de fechamento</p>
        <h1 className="text-3xl font-black">{fechamento.cliente?.razaoSocial}</h1>
        <div className="flex items-center gap-3 mt-2">
          <span className="font-mono text-sm text-gray-500">{fechamento.competencia}</span>
          <Badge variant="outline" className="font-mono text-xs">
            {STATUS_LABEL[fechamento.status] ?? fechamento.status}
          </Badge>
        </div>
      </div>
      <PipelineStepper
        fechamentoId={fechamento.id}
        passos={fechamento.passos ?? []}
        onAtualizar={carregar}
      />
      <div className="mt-6">
        <Link href="/fechamento" className="font-mono text-sm text-gray-500 hover:text-black">← Voltar</Link>
      </div>
    </div>
  )
}
