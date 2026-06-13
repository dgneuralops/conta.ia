import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

const REGIME_LABEL: Record<string, string> = {
  SIMPLES_NACIONAL: "Simples",
  LUCRO_PRESUMIDO: "Presumido",
  LUCRO_REAL: "Real",
  MEI: "MEI",
}

export default async function ClientesPage() {
  const session = await auth()
  const escritorioId = (session!.user as any).escritorioId

  const clientes = await db.cliente.findMany({
    where: { escritorioId, ativo: true },
    orderBy: { razaoSocial: "asc" },
    include: { _count: { select: { fechamentos: true } } },
  })

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black">Clientes</h1>
          <p className="text-gray-500 font-mono text-sm mt-1">/// {clientes.length} clientes ativos</p>
        </div>
        <Link href="/clientes/novo">
          <Button className="bg-black text-white hover:bg-gray-800 font-mono">
            <Plus size={16} className="mr-2" /> NOVO CLIENTE
          </Button>
        </Link>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-black text-white">
            <tr>
              {["Razão Social", "CNPJ", "Regime", "Fechamentos", "Ação"].map((h) => (
                <th key={h} className="text-left px-4 py-3 text-xs font-mono uppercase tracking-wider">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {clientes.map((c) => (
              <tr key={c.id} className="border-b border-gray-100 hover:bg-gray-50">
                <td className="px-4 py-3 font-semibold">{c.razaoSocial}</td>
                <td className="px-4 py-3 font-mono text-sm text-gray-500">{c.cnpj || "—"}</td>
                <td className="px-4 py-3">
                  <Badge variant="outline" className="font-mono text-xs">
                    {REGIME_LABEL[c.regime]}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-sm text-gray-500">{c._count.fechamentos}</td>
                <td className="px-4 py-3">
                  <Link href={`/clientes/${c.id}`} className="text-sm font-mono text-blue-600 hover:underline">
                    Ver →
                  </Link>
                </td>
              </tr>
            ))}
            {clientes.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-gray-400 text-sm">
                  Nenhum cliente cadastrado ainda.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
