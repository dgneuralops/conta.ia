import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { notFound } from "next/navigation"
import Link from "next/link"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const REGIME_LABEL: Record<string, string> = {
  SIMPLES_NACIONAL: "Simples Nacional",
  LUCRO_PRESUMIDO: "Lucro Presumido",
  LUCRO_REAL: "Lucro Real",
  MEI: "MEI",
}

export default async function ClienteDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const session = await auth()
  const escritorioId = (session!.user as any).escritorioId

  const cliente = await db.cliente.findFirst({
    where: { id, escritorioId },
    include: {
      fechamentos: { orderBy: { criadoEm: "desc" }, take: 10 },
      funcionarios: true,
    },
  })

  if (!cliente) notFound()

  return (
    <div className="p-8 max-w-3xl">
      <div className="mb-6">
        <p className="font-mono text-sm text-gray-400 mb-1">/// detalhe do cliente</p>
        <h1 className="text-3xl font-black">{cliente.razaoSocial}</h1>
        <div className="flex items-center gap-3 mt-2">
          <Badge variant="outline" className="font-mono text-xs">{REGIME_LABEL[cliente.regime]}</Badge>
          {cliente.cnpj && <span className="font-mono text-sm text-gray-500">{cliente.cnpj}</span>}
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
        <h2 className="font-bold mb-4">Fechamentos Recentes</h2>
        {cliente.fechamentos.length === 0 ? (
          <p className="text-sm text-gray-400">Nenhum fechamento ainda.</p>
        ) : (
          <div className="space-y-2">
            {cliente.fechamentos.map((f) => (
              <Link
                key={f.id}
                href={`/fechamento/${f.id}`}
                className="flex items-center justify-between p-3 border border-gray-100 rounded-lg hover:bg-gray-50"
              >
                <span className="font-mono text-sm">{f.competencia}</span>
                <Badge variant={f.status === "CONCLUIDO" ? "default" : "secondary"} className="text-xs font-mono">
                  {f.status}
                </Badge>
              </Link>
            ))}
          </div>
        )}
      </div>

      <div className="flex gap-3">
        <Link href={`/fechamento?clienteId=${cliente.id}`}>
          <Button className="bg-black text-white font-mono text-sm">
            + NOVO FECHAMENTO
          </Button>
        </Link>
        <Link href="/clientes">
          <Button variant="outline" className="font-mono text-sm">← VOLTAR</Button>
        </Link>
      </div>
    </div>
  )
}
