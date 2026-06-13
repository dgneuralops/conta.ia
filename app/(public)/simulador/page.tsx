"use client"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"

export default function SimuladorPage() {
  const [loading, setLoading] = useState(false)
  const [resultado, setResultado] = useState<string | null>(null)
  const [regime, setRegime] = useState("")
  const [erro, setErro] = useState("")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!regime) { setErro("Selecione o regime tributário"); return }
    setLoading(true)
    setErro("")
    const fd = new FormData(e.currentTarget)

    const res = await fetch("/api/simulador", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        razaoSocial: fd.get("razaoSocial"),
        regime,
        faturamentoAnual: Number(fd.get("faturamentoAnual")),
        atividade: fd.get("atividade"),
        email: fd.get("email"),
        nome: fd.get("nome") || undefined,
      }),
    })

    const data = await res.json()
    if (data.ok) {
      setResultado(data.resultado)
    } else {
      setErro(data.erro ?? data.error ?? "Erro ao processar simulação")
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#dce7dc]">
      <header className="border-b border-[#a8b8a8] px-8 py-5 flex items-center justify-between">
        <Link href="/" className="font-mono font-bold text-xl">ContaIA</Link>
        <Link
          href="/cadastro"
          className="font-mono text-sm border border-black px-4 py-2 hover:bg-black hover:text-white transition-colors"
        >
          TESTAR GRÁTIS →
        </Link>
      </header>

      <div className="max-w-2xl mx-auto px-6 py-16">
        <p className="font-mono text-sm text-gray-500 mb-3">/// FERRAMENTA GRATUITA</p>
        <h1 className="text-4xl font-black leading-tight mb-4">
          Simulador da Reforma Tributária CBS/IBS
        </h1>
        <p className="text-gray-600 mb-10">
          Descubra o impacto da EC 132/2023 no seu cliente. Simulação gratuita com cronograma 2026–2032.
        </p>

        {!resultado ? (
          <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-2xl p-8 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Razão Social</Label>
                <Input name="razaoSocial" placeholder="Empresa Exemplo Ltda" required />
              </div>
              <div>
                <Label>Atividade Principal</Label>
                <Input name="atividade" placeholder="Ex: Comércio varejista" required />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Regime Tributário</Label>
                <Select onValueChange={(v: string | null) => setRegime(v ?? "")}>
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
                <Label>Faturamento Anual (R$)</Label>
                <Input name="faturamentoAnual" type="number" placeholder="480000" required />
              </div>
            </div>
            <div className="border-t pt-4 grid grid-cols-2 gap-4">
              <div>
                <Label>Seu nome</Label>
                <Input name="nome" placeholder="João Silva" />
              </div>
              <div>
                <Label>Seu e-mail (para receber o relatório)</Label>
                <Input name="email" type="email" placeholder="joao@escritorio.com.br" required />
              </div>
            </div>
            {erro && <p className="text-sm text-red-500">{erro}</p>}
            <Button
              type="submit"
              className="w-full bg-black text-white font-mono"
              disabled={loading || !regime}
            >
              {loading ? "SIMULANDO..." : "SIMULAR IMPACTO GRATUITAMENTE →"}
            </Button>
            <p className="text-xs text-center text-gray-400">
              Você receberá o relatório por e-mail. Sem spam.
            </p>
          </form>
        ) : (
          <div className="bg-white border border-gray-200 rounded-2xl p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-black">Resultado da Simulação</h2>
              <button
                onClick={() => setResultado(null)}
                className="font-mono text-xs text-gray-400 hover:text-black"
              >
                Nova simulação
              </button>
            </div>
            <pre className="text-sm whitespace-pre-wrap font-mono text-gray-700 leading-relaxed">
              {resultado}
            </pre>
            <div className="mt-8 p-4 bg-black text-white rounded-xl">
              <p className="font-bold mb-2">Quer fazer isso para todos os seus clientes?</p>
              <p className="text-sm text-gray-300 mb-4">
                O ContaIA automatiza a análise da Reforma Tributária para toda a sua carteira.
              </p>
              <Link
                href="/cadastro"
                className="inline-block bg-white text-black font-mono font-bold text-sm px-6 py-3"
              >
                TESTAR GRÁTIS 14 DIAS →
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
