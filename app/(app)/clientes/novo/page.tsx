"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"

export default function NovoClientePage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [regime, setRegime] = useState("")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!regime) { setError("Selecione o regime tributário"); return }
    setLoading(true)
    setError("")
    const fd = new FormData(e.currentTarget)

    const res = await fetch("/api/clientes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        razaoSocial: fd.get("razaoSocial"),
        cnpj: fd.get("cnpj") || undefined,
        regime,
        email: fd.get("email") || undefined,
        telefone: fd.get("telefone") || undefined,
      }),
    })

    if (res.ok) {
      router.push("/clientes")
    } else {
      const data = await res.json()
      setError(data.error || "Erro ao cadastrar cliente")
    }
    setLoading(false)
  }

  return (
    <div className="p-8 max-w-xl">
      <Link href="/clientes" className="font-mono text-xs text-[#111]/40 hover:text-[#111] mb-6 block">
        ← VOLTAR
      </Link>
      <h1 className="text-3xl font-black text-[#111] mb-1">Novo Cliente</h1>
      <p className="font-mono text-xs text-[#111]/40 mb-8">/// cadastrar novo cliente</p>

      <form onSubmit={handleSubmit} className="bg-white border border-[#111]/10 p-6 space-y-5">
        <div>
          <label className="font-mono text-xs text-[#111]/50 uppercase tracking-wider block mb-1">
            Razão Social *
          </label>
          <input
            name="razaoSocial"
            required
            className="w-full border border-[#111]/20 text-[#111] font-mono text-sm px-3 py-2 outline-none focus:border-[#111] transition-colors bg-transparent"
          />
        </div>
        <div>
          <label className="font-mono text-xs text-[#111]/50 uppercase tracking-wider block mb-1">
            CNPJ
          </label>
          <input
            name="cnpj"
            placeholder="00.000.000/0001-00"
            className="w-full border border-[#111]/20 text-[#111] font-mono text-sm px-3 py-2 outline-none focus:border-[#111] transition-colors bg-transparent placeholder:text-[#111]/20"
          />
        </div>
        <div>
          <label className="font-mono text-xs text-[#111]/50 uppercase tracking-wider block mb-1">
            Regime Tributário *
          </label>
          <Select onValueChange={(v) => setRegime((v as string) ?? "")}>
            <SelectTrigger className="font-mono text-sm border-[#111]/20 focus:border-[#111]">
              <SelectValue placeholder="Selecionar..." />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="SIMPLES_NACIONAL">Simples Nacional</SelectItem>
              <SelectItem value="LUCRO_PRESUMIDO">Lucro Presumido</SelectItem>
              <SelectItem value="LUCRO_REAL">Lucro Real</SelectItem>
              <SelectItem value="MEI">MEI</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="font-mono text-xs text-[#111]/50 uppercase tracking-wider block mb-1">
            E-mail
          </label>
          <input
            name="email"
            type="email"
            className="w-full border border-[#111]/20 text-[#111] font-mono text-sm px-3 py-2 outline-none focus:border-[#111] transition-colors bg-transparent"
          />
        </div>
        <div>
          <label className="font-mono text-xs text-[#111]/50 uppercase tracking-wider block mb-1">
            Telefone / WhatsApp
          </label>
          <input
            name="telefone"
            placeholder="+55 11 99999-9999"
            className="w-full border border-[#111]/20 text-[#111] font-mono text-sm px-3 py-2 outline-none focus:border-[#111] transition-colors bg-transparent placeholder:text-[#111]/20"
          />
        </div>
        {error && (
          <p className="font-mono text-xs text-red-500 bg-red-50 px-3 py-2">/// {error}</p>
        )}
        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="bg-[#111] text-white font-mono text-xs font-bold px-6 py-3 hover:bg-[#333] transition-colors disabled:opacity-50"
          >
            {loading ? "SALVANDO..." : "SALVAR CLIENTE →"}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="border border-[#111]/20 text-[#111] font-mono text-xs px-6 py-3 hover:border-[#111] transition-colors"
          >
            CANCELAR
          </button>
        </div>
      </form>
    </div>
  )
}
