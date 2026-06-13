"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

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
      <h1 className="text-3xl font-black mb-1">Novo Cliente</h1>
      <p className="text-gray-500 font-mono text-sm mb-8">/// cadastrar novo cliente</p>

      <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-xl p-6 space-y-4">
        <div>
          <Label>Razão Social *</Label>
          <Input name="razaoSocial" required />
        </div>
        <div>
          <Label>CNPJ</Label>
          <Input name="cnpj" placeholder="00.000.000/0001-00" />
        </div>
        <div>
          <Label>Regime Tributário *</Label>
          <Select onValueChange={(v) => setRegime((v as string) ?? "")}>
            <SelectTrigger>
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
          <Label>E-mail</Label>
          <Input name="email" type="email" />
        </div>
        <div>
          <Label>Telefone / WhatsApp</Label>
          <Input name="telefone" placeholder="+55 11 99999-9999" />
        </div>
        {error && <p className="text-sm text-red-500">{error}</p>}
        <div className="flex gap-3 pt-2">
          <Button type="submit" className="bg-black text-white font-mono" disabled={loading}>
            {loading ? "SALVANDO..." : "SALVAR CLIENTE →"}
          </Button>
          <Button type="button" variant="outline" onClick={() => router.back()} className="font-mono">
            CANCELAR
          </Button>
        </div>
      </form>
    </div>
  )
}
