import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { notFound } from "next/navigation"
import Link from "next/link"
import { NovoFechamentoButton } from "./novo-fechamento-button"

const REGIME_LABEL: Record<string, string> = {
  SIMPLES_NACIONAL: "Simples Nacional",
  LUCRO_PRESUMIDO: "Lucro Presumido",
  LUCRO_REAL: "Lucro Real",
  MEI: "MEI",
}

const STATUS_STYLE: Record<string, string> = {
  PENDENTE: "bg-amber-100 text-amber-800",
  EM_ANDAMENTO: "bg-[#dce7dc] text-[#111]",
  CONCLUIDO: "bg-[#111] text-white",
  COM_ERRO: "bg-red-100 text-red-800",
}

export default async function ClienteDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const session = await auth()
  const escritorioId = (session!.user as any).escritorioId

  const cliente = await db.cliente.findFirst({
    where: { id, escritorioId },
    include: {
      fechamentos: {
        orderBy: { criadoEm: "desc" },
        take: 12,
        include: { _count: { select: { passos: true } }, passos: { where: { status: "CONCLUIDO" }, select: { id: true } } },
      },
    },
  })

  if (!cliente) notFound()

  return (
    <div className="p-8 max-w-4xl">
      <Link href="/clientes" className="font-mono text-xs text-[#111]/40 hover:text-[#111] mb-6 block">
        ← VOLTAR
      </Link>

      {/* Header do cliente */}
      <div className="bg-[#dce7dc] p-6 mb-6">
        <p className="font-mono text-xs text-[#111]/40 mb-1">/// ficha do cliente</p>
        <h1 className="text-3xl font-black text-[#111]">{cliente.razaoSocial}</h1>
        <div className="flex items-center gap-4 mt-3">
          <span className="font-mono text-xs bg-[#111] text-white px-2 py-0.5">
            {REGIME_LABEL[cliente.regime]}
          </span>
          {cliente.cnpj && (
            <span className="font-mono text-xs text-[#111]/50">{cliente.cnpj}</span>
          )}
          {cliente.email && (
            <span className="font-mono text-xs text-[#111]/50">{cliente.email}</span>
          )}
          {cliente.telefone && (
            <span className="font-mono text-xs text-[#111]/50">{cliente.telefone}</span>
          )}
        </div>
      </div>

      {/* Como funciona — explicação */}
      <div className="bg-white border border-[#111]/10 p-5 mb-6">
        <p className="font-mono text-xs text-[#111]/40 uppercase tracking-wider mb-3">/// como funciona o fechamento</p>
        <div className="grid grid-cols-3 gap-4">
          {[
            { n: "01", title: "Inicie um fechamento", desc: "Clique em 'Novo Fechamento' para abrir o pipeline do mês. Cada competência tem 7 passos." },
            { n: "02", title: "Execute os agentes", desc: "Dentro do pipeline, clique 'EXECUTAR AGENTE' em cada passo. A IA realiza a análise e salva o resultado." },
            { n: "03", title: "Revise e entregue", desc: "Os outputs ficam salvos no fechamento do cliente. O passo 7 gera a mensagem de entrega para o WhatsApp." },
          ].map(({ n, title, desc }) => (
            <div key={n}>
              <span className="font-mono text-xs text-[#111]/20">{n}</span>
              <p className="font-bold text-sm text-[#111] mt-1 mb-1">{title}</p>
              <p className="text-xs text-[#111]/50 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Histórico de fechamentos */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-black text-lg text-[#111]">Fechamentos</h2>
          <p className="font-mono text-xs text-[#111]/40">{cliente.fechamentos.length} competências registradas</p>
        </div>
        <NovoFechamentoButton clienteId={cliente.id} />
      </div>

      <div className="space-y-2">
        {cliente.fechamentos.map((f) => {
          const concluidos = f.passos.length
          const total = f._count.passos
          const pct = total > 0 ? Math.round((concluidos / total) * 100) : 0

          return (
            <Link
              key={f.id}
              href={`/fechamento/${f.id}`}
              className="flex items-center gap-4 bg-white border border-[#111]/10 p-4 hover:border-[#111]/30 hover:bg-[#dce7dc]/20 transition-all group"
            >
              <div className="font-mono text-sm font-bold text-[#111] w-20">{f.competencia}</div>

              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <div className="h-1.5 bg-[#111]/10 flex-1">
                    <div className="h-1.5 bg-[#111] transition-all" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="font-mono text-xs text-[#111]/40">{concluidos}/{total}</span>
                </div>
              </div>

              <span className={`font-mono text-xs px-2 py-0.5 ${STATUS_STYLE[f.status] ?? "bg-gray-100"}`}>
                {f.status}
              </span>

              <span className="font-mono text-xs text-[#111]/30 group-hover:text-[#111] transition-colors">
                ABRIR →
              </span>
            </Link>
          )
        })}

        {cliente.fechamentos.length === 0 && (
          <div className="text-center py-12 bg-white border border-[#111]/10">
            <p className="font-mono text-xs text-[#111]/30">/// nenhum fechamento ainda — crie o primeiro acima</p>
          </div>
        )}
      </div>
    </div>
  )
}
