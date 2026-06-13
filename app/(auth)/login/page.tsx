"use client"
import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function LoginPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError("")
    const fd = new FormData(e.currentTarget)

    const result = await signIn("credentials", {
      email: fd.get("email"),
      senha: fd.get("senha"),
      redirect: false,
    })

    if (result?.ok) {
      router.push("/dashboard")
    } else {
      setError("E-mail ou senha incorretos")
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-[#dce7dc] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        {/* Logo */}
        <div className="mb-8">
          <span className="font-mono font-bold text-[#111] text-2xl tracking-tight">ContaIA</span>
          <p className="font-mono text-xs text-[#111]/50 mt-1">/// sistema de fechamento contábil</p>
        </div>

        {/* Card */}
        <div className="bg-[#111] text-white p-8">
          <h1 className="font-mono font-bold text-lg mb-6">ACESSAR CONTA</h1>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="font-mono text-xs text-white/60 uppercase tracking-wider block mb-1">
                E-mail
              </label>
              <input
                name="email"
                type="email"
                required
                className="w-full bg-white/10 border border-white/20 text-white placeholder:text-white/30 font-mono text-sm px-3 py-2 outline-none focus:border-[#dce7dc] transition-colors"
              />
            </div>
            <div>
              <label className="font-mono text-xs text-white/60 uppercase tracking-wider block mb-1">
                Senha
              </label>
              <input
                name="senha"
                type="password"
                minLength={6}
                required
                className="w-full bg-white/10 border border-white/20 text-white placeholder:text-white/30 font-mono text-sm px-3 py-2 outline-none focus:border-[#dce7dc] transition-colors"
              />
            </div>

            {error && (
              <p className="font-mono text-xs text-red-400 bg-red-400/10 px-3 py-2">
                /// {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#dce7dc] text-[#111] font-mono font-bold text-sm py-3 hover:bg-white transition-colors disabled:opacity-50 mt-2"
            >
              {loading ? "ENTRANDO..." : "ENTRAR →"}
            </button>
          </form>
        </div>

        <p className="mt-6 text-center font-mono text-xs text-[#111]/60">
          Não tem conta?{" "}
          <Link href="/cadastro" className="text-[#111] font-bold hover:underline">
            Criar conta grátis
          </Link>
        </p>
      </div>
    </div>
  )
}
