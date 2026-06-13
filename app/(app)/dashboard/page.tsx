import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import Link from "next/link"

export default async function DashboardPage() {
  const session = await auth()
  const escritorioId = (session!.user as any).escritorioId

  const [totalClientes, fechamentosConcluidos, pendentes] = await Promise.all([
    db.cliente.count({ where: { escritorioId, ativo: true } }),
    db.fechamento.count({
      where: {
        cliente: { escritorioId },
        status: "CONCLUIDO",
        criadoEm: { gte: new Date(new Date().setHours(0, 0, 0, 0)) },
      },
    }),
    db.fechamento.count({
      where: { cliente: { escritorioId }, status: "PENDENTE" },
    }),
  ])

  const cards = [
    { label: "Clientes ativos", value: totalClientes, accent: "bg-[#dce7dc]" },
    { label: "Fechamentos hoje", value: fechamentosConcluidos, accent: "bg-[#dce7dc]" },
    { label: "Pendentes", value: pendentes, accent: "bg-amber-100" },
  ]

  return (
    <div className="p-8">
      <h1 className="text-3xl font-black text-[#111] mb-1">Dashboard</h1>
      <p className="font-mono text-xs text-[#111]/40 mb-8">/// visão geral do escritório</p>

      <div className="grid grid-cols-3 gap-4 mb-8">
        {cards.map(({ label, value, accent }) => (
          <div key={label} className={`${accent} p-6`}>
            <p className="font-mono text-xs text-[#111]/50 uppercase tracking-wider mb-3">{label}</p>
            <p className="text-5xl font-black text-[#111]">{value}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-3">
        <Link
          href="/clientes/novo"
          className="bg-[#111] text-white font-mono text-xs font-bold px-6 py-3 hover:bg-[#333] transition-colors"
        >
          + NOVO CLIENTE
        </Link>
        <Link
          href="/fechamento"
          className="border border-[#111] text-[#111] font-mono text-xs font-bold px-6 py-3 hover:bg-[#111] hover:text-white transition-colors"
        >
          VER FECHAMENTOS →
        </Link>
      </div>
    </div>
  )
}
