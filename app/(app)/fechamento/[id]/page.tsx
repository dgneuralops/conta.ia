"use client"
import { useEffect, useState, useCallback } from "react"
import { PipelineStepper } from "@/components/fechamento/pipeline-stepper"
import { AreaDocumentos } from "@/components/fechamento/area-documentos"
import Link from "next/link"

const STATUS_STYLE: Record<string, string> = {
  PENDENTE: "bg-amber-100 text-amber-800",
  EM_ANDAMENTO: "bg-[#dce7dc] text-[#111]",
  CONCLUIDO: "bg-[#111] text-white",
  COM_ERRO: "bg-red-100 text-red-800",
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

  if (!fechamento) return (
    <div className="p-8 font-mono text-xs text-[#111]/30">/// carregando...</div>
  )

  return (
    <div className="p-8 max-w-3xl">
      <Link href="/fechamento" className="font-mono text-xs text-[#111]/40 hover:text-[#111] mb-6 block">
        ← VOLTAR
      </Link>
      <div className="mb-8">
        <p className="font-mono text-xs text-[#111]/40 mb-1">/// pipeline de fechamento</p>
        <h1 className="text-3xl font-black text-[#111]">{fechamento.cliente?.razaoSocial}</h1>
        <div className="flex items-center gap-3 mt-2">
          <span className="font-mono text-xs text-[#111]/40">{fechamento.competencia}</span>
          <span className={`font-mono text-xs px-2 py-0.5 ${STATUS_STYLE[fechamento.status] ?? "bg-gray-100"}`}>
            {fechamento.status}
          </span>
        </div>
      </div>
      {/* Área de documentos — entre o header e o pipeline */}
      <AreaDocumentos
        fechamentoId={fechamento.id}
        competencia={fechamento.competencia}
      />

      <PipelineStepper
        fechamentoId={fechamento.id}
        passos={fechamento.passos ?? []}
        onAtualizar={carregar}
      />
    </div>
  )
}
