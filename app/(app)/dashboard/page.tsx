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
    { label: "Clientes ativos", value: totalClientes, color: "text-black" },
    { label: "Fechamentos hoje", value: fechamentosConcluidos, color: "text-green-600" },
    { label: "Pendentes", value: pendentes, color: "text-orange-500" },
  ]

  return (
    <div className="p-8">
      <h1 className="text-3xl font-black mb-1">Dashboard</h1>
      <p className="text-gray-500 font-mono text-sm mb-8">/// visão geral do escritório</p>
      <div className="grid grid-cols-3 gap-6 mb-8">
        {cards.map(({ label, value, color }) => (
          <div key={label} className="bg-white border border-gray-200 rounded-xl p-6">
            <p className="text-xs font-mono text-gray-400 uppercase tracking-wider mb-2">{label}</p>
            <p className={`text-4xl font-black ${color}`}>{value}</p>
          </div>
        ))}
      </div>
      <div className="flex gap-4">
        <Link
          href="/clientes/novo"
          className="bg-black text-white font-mono text-sm px-6 py-3 hover:bg-gray-800 transition-colors"
        >
          + NOVO CLIENTE
        </Link>
        <Link
          href="/fechamento"
          className="border border-black text-black font-mono text-sm px-6 py-3 hover:bg-black hover:text-white transition-colors"
        >
          VER FECHAMENTOS →
        </Link>
      </div>
    </div>
  )
}
