import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { Badge } from "@/components/ui/badge"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"

export default async function WhatsappPage() {
  const session = await auth()
  const escritorioId = (session!.user as any).escritorioId

  const mensagens = await db.mensagemWhatsapp.findMany({
    where: { escritorioId },
    orderBy: { criadoEm: "desc" },
    take: 50,
  })

  return (
    <div className="p-8">
      <h1 className="text-3xl font-black mb-1">WhatsApp</h1>
      <p className="text-gray-500 font-mono text-sm mb-8">/// triagem inteligente de mensagens</p>

      <div className="space-y-3">
        {mensagens.map((m) => (
          <div
            key={m.id}
            className={`bg-white border rounded-xl p-4 ${m.urgencia === "URGENTE" ? "border-red-200" : "border-gray-200"}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-mono text-sm font-bold">{m.telefone}</span>
                  <Badge
                    variant={m.urgencia === "URGENTE" ? "destructive" : "secondary"}
                    className="text-xs font-mono"
                  >
                    {m.urgencia}
                  </Badge>
                  {m.processada && (
                    <Badge variant="outline" className="text-xs font-mono text-green-600">
                      Triada
                    </Badge>
                  )}
                </div>
                <p className="text-sm text-gray-700">{m.mensagem}</p>
                {m.respostaIa && (
                  <div className="mt-3 bg-gray-50 rounded-lg p-3 border border-gray-100">
                    <p className="text-xs font-mono text-gray-400 mb-1">RESPOSTA ENVIADA:</p>
                    <p className="text-sm text-gray-600">{m.respostaIa}</p>
                  </div>
                )}
              </div>
              <span className="font-mono text-xs text-gray-400 flex-shrink-0">
                {format(m.criadoEm, "dd/MM HH:mm", { locale: ptBR })}
              </span>
            </div>
          </div>
        ))}
        {mensagens.length === 0 && (
          <div className="text-center py-16 text-gray-400">
            <p className="font-mono text-sm">Nenhuma mensagem recebida ainda.</p>
            <p className="text-xs text-gray-300 mt-2">
              Configure o webhook da Evolution API apontando para /api/whatsapp/webhook
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
