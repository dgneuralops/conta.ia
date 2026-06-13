"use client"
import { useEffect, useState } from "react"
import Link from "next/link"

const STATUS_STYLE: Record<string, string> = {
  PENDENTE: "bg-amber-100 text-amber-800",
  EM_ANDAMENTO: "bg-[#dce7dc] text-[#111]",
  CONCLUIDO: "bg-[#111] text-white",
  COM_ERRO: "bg-red-100 text-red-800",
}

export default function FechamentosPage() {
  const [fechamentos, setFechamentos] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch("/api/fechamento")
      .then((r) => r.json())
      .then((d) => { setFechamentos(d); setLoading(false) })
  }, [])

  return (
    <div className="p-8">
      <h1 className="text-3xl font-black text-[#111] mb-1">Fechamentos</h1>
      <p className="font-mono text-xs text-[#111]/40 mb-8">/// pipeline de fechamento mensal</p>

      {loading ? (
        <p className="font-mono text-xs text-[#111]/30">/// carregando...</p>
      ) : (
        <div className="bg-white border border-[#111]/10 overflow-hidden">
          <table className="w-full">
            <thead className="bg-[#111] text-white">
              <tr>
                {["Cliente", "Competência", "Status", "Passos", ""].map((h, i) => (
                  <th key={i} className="text-left px-4 py-3 font-mono text-xs uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {fechamentos.map((f) => {
                const concluidos = f.passos?.filter((p: any) => p.status === "CONCLUIDO").length ?? 0
                const total = f.passos?.length ?? 7
                const pct = Math.round((concluidos / total) * 100)
                return (
                  <tr key={f.id} className="border-b border-[#111]/5 hover:bg-[#dce7dc]/30 transition-colors">
                    <td className="px-4 py-3 font-semibold text-[#111] text-sm">{f.cliente?.razaoSocial}</td>
                    <td className="px-4 py-3 font-mono text-xs text-[#111]/50">{f.competencia}</td>
                    <td className="px-4 py-3">
                      <span className={`font-mono text-xs px-2 py-0.5 ${STATUS_STYLE[f.status] ?? "bg-gray-100"}`}>
                        {f.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-20 bg-[#111]/10">
                          <div className="h-1.5 bg-[#111]" style={{ width: `${pct}%` }} />
                        </div>
                        <span className="font-mono text-xs text-[#111]/40">{concluidos}/{total}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <Link href={`/fechamento/${f.id}`} className="font-mono text-xs text-[#111] hover:underline font-bold">
                        ABRIR →
                      </Link>
                    </td>
                  </tr>
                )
              })}
              {fechamentos.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-12 text-center font-mono text-xs text-[#111]/30">
                    /// nenhum fechamento iniciado ainda
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
