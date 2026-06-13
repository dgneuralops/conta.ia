"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Plus } from "lucide-react"

const COMPETENCIAS = [
  "2025-06", "2025-07", "2025-08", "2025-09", "2025-10", "2025-11", "2025-12",
  "2026-01", "2026-02", "2026-03", "2026-04", "2026-05", "2026-06",
]

export function NovoFechamentoButton({ clienteId }: { clienteId: string }) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [competencia, setCompetencia] = useState("")
  const [aberto, setAberto] = useState(false)

  async function criar() {
    if (!competencia) return
    setLoading(true)
    const res = await fetch("/api/fechamento", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ clienteId, competencia }),
    })
    if (res.ok) {
      const data = await res.json()
      router.push(`/fechamento/${data.id}`)
    }
    setLoading(false)
  }

  if (!aberto) {
    return (
      <button
        onClick={() => setAberto(true)}
        className="flex items-center gap-2 bg-[#111] text-white font-mono text-xs font-bold px-5 py-3 hover:bg-[#333] transition-colors"
      >
        <Plus size={14} /> NOVO FECHAMENTO
      </button>
    )
  }

  return (
    <div className="flex items-center gap-2">
      <select
        value={competencia}
        onChange={(e) => setCompetencia(e.target.value)}
        className="border border-[#111]/20 font-mono text-xs px-3 py-2.5 outline-none focus:border-[#111] bg-white"
      >
        <option value="">Selecionar mês...</option>
        {COMPETENCIAS.map((c) => (
          <option key={c} value={c}>{c}</option>
        ))}
      </select>
      <button
        onClick={criar}
        disabled={!competencia || loading}
        className="bg-[#111] text-white font-mono text-xs font-bold px-4 py-2.5 hover:bg-[#333] transition-colors disabled:opacity-40"
      >
        {loading ? "..." : "CRIAR →"}
      </button>
      <button
        onClick={() => setAberto(false)}
        className="font-mono text-xs text-[#111]/40 hover:text-[#111] px-2"
      >
        ✕
      </button>
    </div>
  )
}
