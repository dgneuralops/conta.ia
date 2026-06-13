import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { PLANOS } from "@/lib/stripe"

export default async function ConfiguracoesPage() {
  const session = await auth()
  const escritorioId = (session!.user as any).escritorioId

  const escritorio = await db.escritorio.findUnique({
    where: { id: escritorioId },
    select: { nome: true, email: true, plano: true, trialEndsAt: true, ativo: true },
  })

  const planoAtual = PLANOS[escritorio!.plano]

  return (
    <div className="p-8 max-w-2xl">
      <h1 className="text-3xl font-black text-[#111] mb-1">Configurações</h1>
      <p className="font-mono text-xs text-[#111]/40 mb-8">/// plano e billing</p>

      {/* Plano atual */}
      <div className="bg-[#dce7dc] p-6 mb-4">
        <p className="font-mono text-xs text-[#111]/50 uppercase tracking-wider mb-3">Plano atual</p>
        <div className="flex items-center gap-3 mb-1">
          <span className="text-2xl font-black text-[#111]">{planoAtual.nome}</span>
          <span className={`font-mono text-xs px-2 py-0.5 ${escritorio!.ativo ? "bg-[#111] text-white" : "bg-red-500 text-white"}`}>
            {escritorio!.ativo ? "ATIVO" : "INATIVO"}
          </span>
        </div>
        <p className="font-mono text-xs text-[#111]/60">
          R$ {planoAtual.valor}/mês · até {(planoAtual.limiteClientes as number) === 999999 ? "ilimitados" : planoAtual.limiteClientes} clientes
        </p>
        {escritorio!.trialEndsAt && new Date(escritorio!.trialEndsAt) > new Date() && (
          <p className="font-mono text-xs text-amber-700 mt-2 bg-amber-100 px-3 py-2">
            /// trial ativo até {new Date(escritorio!.trialEndsAt).toLocaleDateString("pt-BR")}
          </p>
        )}
      </div>

      {/* Escritório */}
      <div className="bg-white border border-[#111]/10 p-6 mb-8">
        <p className="font-mono text-xs text-[#111]/50 uppercase tracking-wider mb-3">Escritório</p>
        <p className="font-semibold text-[#111]">{escritorio!.nome}</p>
        <p className="font-mono text-xs text-[#111]/40">{escritorio!.email}</p>
      </div>

      {/* Planos */}
      <p className="font-mono text-xs text-[#111]/50 uppercase tracking-wider mb-4">Mudar plano</p>
      <div className="grid grid-cols-3 gap-3">
        {(Object.entries(PLANOS) as [string, typeof PLANOS.SOLO][]).map(([key, p]) => {
          const isAtual = key === escritorio!.plano
          return (
            <div
              key={key}
              className={`p-5 ${isAtual ? "bg-[#111] text-white" : "bg-white border border-[#111]/10"}`}
            >
              <p className={`font-mono text-xs mb-1 ${isAtual ? "text-white/50" : "text-[#111]/40"}`}>{key}</p>
              <p className="font-black text-xl">R$ {p.valor}</p>
              <p className={`font-mono text-xs mt-1 ${isAtual ? "text-white/50" : "text-[#111]/40"}`}>
                {(p.limiteClientes as number) === 999999 ? "ilimitados" : `${p.limiteClientes} clientes`}
              </p>
              {!isAtual && (
                <form action="/api/stripe/checkout" method="POST" className="mt-4">
                  <input type="hidden" name="plano" value={key} />
                  <button
                    type="submit"
                    className="w-full bg-[#111] text-white font-mono text-xs py-2 hover:bg-[#333] transition-colors"
                  >
                    ASSINAR →
                  </button>
                </form>
              )}
              {isAtual && (
                <p className="font-mono text-xs text-white/40 mt-4">/// plano atual</p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
