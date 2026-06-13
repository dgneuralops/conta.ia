"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function CadastroPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError("")
    const fd = new FormData(e.currentTarget)

    const res = await fetch("/api/auth/cadastro", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        nomeEscritorio: fd.get("nomeEscritorio"),
        nome: fd.get("nome"),
        email: fd.get("email"),
        senha: fd.get("senha"),
      }),
    })

    if (res.ok) {
      router.push("/login?cadastro=ok")
    } else {
      const data = await res.json()
      setError(data.error || "Erro ao criar conta")
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-2xl font-black">ContaIA</CardTitle>
          <p className="text-sm text-gray-500">Crie sua conta — 14 dias grátis</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label htmlFor="nomeEscritorio">Nome do escritório</Label>
              <Input id="nomeEscritorio" name="nomeEscritorio" required />
            </div>
            <div>
              <Label htmlFor="nome">Seu nome</Label>
              <Input id="nome" name="nome" required />
            </div>
            <div>
              <Label htmlFor="email">E-mail</Label>
              <Input id="email" name="email" type="email" required />
            </div>
            <div>
              <Label htmlFor="senha">Senha</Label>
              <Input id="senha" name="senha" type="password" minLength={6} required />
            </div>
            {error && <p className="text-sm text-red-500">{error}</p>}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Criando conta..." : "Criar conta grátis →"}
            </Button>
          </form>
          <p className="mt-4 text-center text-sm text-gray-500">
            Já tem conta?{" "}
            <Link href="/login" className="text-black font-medium hover:underline">
              Entrar
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
