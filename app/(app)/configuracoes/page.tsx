import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { PLANOS } from "@/lib/stripe"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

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
      <h1 className="text-3xl font-black mb-1">Configurações</h1>
      <p className="text-gray-500 font-mono text-sm mb-8">/// plano e billing</p>

      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6">
        <h2 className="font-bold text-lg mb-4">Plano atual</h2>
        <div className="flex items-center gap-3 mb-2">
          <span className="text-2xl font-black">{planoAtual.nome}</span>
          <Badge variant={escritorio!.ativo ? "default" : "destructive"} className="font-mono text-xs">
            {escritorio!.ativo ? "ATIVO" : "INATIVO"}
          </Badge>
        </div>
        <p className="text-gray-500 font-mono text-sm mb-4">
          R$ {planoAtual.valor}/mês · até {(planoAtual.limiteClientes as number) === 999999 ? "ilimitados" : planoAtual.limiteClientes} clientes
        </p>
        {escritorio!.trialEndsAt && new Date(escritorio!.trialEndsAt) > new Date() && (
          <p className="text-sm text-amber-600 font-mono">
            Trial ativo até {new Date(escritorio!.trialEndsAt).toLocaleDateString("pt-BR")}
          </p>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {(Object.entries(PLANOS) as [string, typeof PLANOS.SOLO][]).map(([key, p]) => (
          <div
            key={key}
            className={`border rounded-xl p-4 ${key === escritorio!.plano ? "border-black bg-black text-white" : "border-gray-200 bg-white"}`}
          >
            <p className="font-mono text-xs mb-1">{key}</p>
            <p className="font-black text-xl">R$ {p.valor}</p>
            <p className="text-xs mt-1 opacity-70">
              {(p.limiteClientes as number) === 999999 ? "ilimitados" : `${p.limiteClientes} clientes`}
            </p>
            {key !== escritorio!.plano && (
              <form action={`/api/stripe/checkout`} method="POST" className="mt-3">
                <input type="hidden" name="plano" value={key} />
                <Button size="sm" variant="outline" className="w-full text-xs font-mono">
                  Assinar
                </Button>
              </form>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
