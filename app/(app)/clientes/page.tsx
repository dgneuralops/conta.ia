import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import Link from "next/link"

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
      <div className="flex items-end justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-[#111]">Clientes</h1>
          <p className="font-mono text-xs text-[#111]/40 mt-1">/// {clientes.length} clientes ativos</p>
        </div>
        <Link
          href="/clientes/novo"
          className="bg-[#111] text-white font-mono text-xs font-bold px-5 py-3 hover:bg-[#333] transition-colors"
        >
          + NOVO CLIENTE
        </Link>
      </div>

      <div className="bg-white border border-[#111]/10 overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#111] text-white">
            <tr>
              {["Razão Social", "CNPJ", "Regime", "Fechamentos", ""].map((h, i) => (
                <th key={i} className="text-left px-4 py-3 font-mono text-xs uppercase tracking-wider">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {clientes.map((c) => (
              <tr key={c.id} className="border-b border-[#111]/5 hover:bg-[#dce7dc]/30 transition-colors">
                <td className="px-4 py-3 font-semibold text-[#111] text-sm">{c.razaoSocial}</td>
                <td className="px-4 py-3 font-mono text-xs text-[#111]/50">{c.cnpj || "—"}</td>
                <td className="px-4 py-3">
                  <span className="font-mono text-xs bg-[#dce7dc] text-[#111] px-2 py-0.5">
                    {REGIME_LABEL[c.regime]}
                  </span>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-[#111]/50">{c._count.fechamentos}</td>
                <td className="px-4 py-3">
                  <Link href={`/clientes/${c.id}`} className="font-mono text-xs text-[#111] hover:underline font-bold">
                    VER →
                  </Link>
                </td>
              </tr>
            ))}
            {clientes.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center font-mono text-xs text-[#111]/30">
                  /// nenhum cliente cadastrado ainda
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
