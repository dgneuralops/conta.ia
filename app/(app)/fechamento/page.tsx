"use client"
import { useEffect, useState } from "react"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"

const STATUS_COLOR: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  PENDENTE: "secondary",
  EM_ANDAMENTO: "default",
  CONCLUIDO: "outline",
  COM_ERRO: "destructive",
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
      <h1 className="text-3xl font-black mb-1">Fechamentos</h1>
      <p className="text-gray-500 font-mono text-sm mb-8">/// pipeline de fechamento mensal</p>

      {loading ? (
        <p className="text-gray-400 font-mono text-sm">Carregando...</p>
      ) : (
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead className="bg-black text-white">
              <tr>
                {["Cliente", "Competência", "Status", "Passos", "Ação"].map((h) => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-mono uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {fechamentos.map((f) => {
                const concluidos = f.passos?.filter((p: any) => p.status === "CONCLUIDO").length ?? 0
                const total = f.passos?.length ?? 7
                return (
                  <tr key={f.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-4 py-3 font-semibold">{f.cliente?.razaoSocial}</td>
                    <td className="px-4 py-3 font-mono text-sm">{f.competencia}</td>
                    <td className="px-4 py-3">
                      <Badge variant={STATUS_COLOR[f.status]} className="font-mono text-xs">{f.status}</Badge>
                    </td>
                    <td className="px-4 py-3 font-mono text-sm text-gray-500">{concluidos}/{total}</td>
                    <td className="px-4 py-3">
                      <Link href={`/fechamento/${f.id}`} className="text-sm font-mono text-blue-600 hover:underline">
                        Abrir →
                      </Link>
                    </td>
                  </tr>
                )
              })}
              {fechamentos.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-gray-400 text-sm">
                    Nenhum fechamento ainda.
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
