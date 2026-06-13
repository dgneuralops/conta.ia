import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"

const URGENCIA_STYLE: Record<string, string> = {
  URGENTE: "bg-red-100 text-red-800",
  NORMAL: "bg-[#dce7dc] text-[#111]",
  BAIXA: "bg-[#111]/5 text-[#111]/60",
}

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
      <h1 className="text-3xl font-black text-[#111] mb-1">WhatsApp</h1>
      <p className="font-mono text-xs text-[#111]/40 mb-8">/// triagem inteligente de mensagens</p>

      <div className="space-y-2">
        {mensagens.map((m) => (
          <div
            key={m.id}
            className={`bg-white border p-4 ${m.urgencia === "URGENTE" ? "border-red-200" : "border-[#111]/10"}`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-mono text-sm font-bold text-[#111]">{m.telefone}</span>
                  <span className={`font-mono text-xs px-2 py-0.5 ${URGENCIA_STYLE[m.urgencia] ?? "bg-gray-100"}`}>
                    {m.urgencia}
                  </span>
                  {m.processada && (
                    <span className="font-mono text-xs px-2 py-0.5 bg-[#111] text-white">
                      TRIADA
                    </span>
                  )}
                </div>
                <p className="text-sm text-[#111]/70">{m.mensagem}</p>
                {m.respostaIa && (
                  <div className="mt-3 bg-[#dce7dc] p-3">
                    <p className="font-mono text-xs text-[#111]/40 mb-1">/// resposta enviada</p>
                    <p className="text-sm text-[#111]">{m.respostaIa}</p>
                  </div>
                )}
              </div>
              <span className="font-mono text-xs text-[#111]/30 flex-shrink-0">
                {format(m.criadoEm, "dd/MM HH:mm", { locale: ptBR })}
              </span>
            </div>
          </div>
        ))}
        {mensagens.length === 0 && (
          <div className="text-center py-16 bg-white border border-[#111]/10">
            <p className="font-mono text-xs text-[#111]/30">/// nenhuma mensagem recebida ainda</p>
            <p className="font-mono text-xs text-[#111]/20 mt-2">
              configure o webhook evolution api → /api/whatsapp/webhook
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
