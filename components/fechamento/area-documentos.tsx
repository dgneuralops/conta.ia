"use client"
import { useState, useEffect } from "react"
import { CheckCircle2, Circle, Clock, Plus, Trash2, FileText, ChevronDown } from "lucide-react"

type StatusDocumento = "PENDENTE" | "RECEBIDO" | "ANALISADO"
type TipoDocumento =
  | "EXTRATO_BANCARIO" | "NOTA_FISCAL_ENTRADA" | "NOTA_FISCAL_SAIDA"
  | "COMPROVANTE_DESPESA" | "FOLHA_PAGAMENTO" | "CONTRATO" | "DECLARACAO" | "OUTRO"

interface Documento {
  id: string
  nome: string
  tipo: TipoDocumento
  status: StatusDocumento
  observacao?: string | null
  criadoEm: string
}

const TIPO_LABEL: Record<TipoDocumento, string> = {
  EXTRATO_BANCARIO: "Extrato bancário",
  NOTA_FISCAL_ENTRADA: "NF de entrada",
  NOTA_FISCAL_SAIDA: "NF de saída",
  COMPROVANTE_DESPESA: "Comprovante de despesa",
  FOLHA_PAGAMENTO: "Folha de pagamento",
  CONTRATO: "Contrato",
  DECLARACAO: "Declaração",
  OUTRO: "Outro",
}

const STATUS_CONFIG = {
  PENDENTE: { label: "Aguardando", icon: Circle, style: "text-amber-600 bg-amber-50 border-amber-200" },
  RECEBIDO: { label: "Recebido", icon: CheckCircle2, style: "text-[#111] bg-[#dce7dc] border-[#111]/20" },
  ANALISADO: { label: "Analisado", icon: CheckCircle2, style: "text-white bg-[#111] border-[#111]" },
}

const DOCS_SUGERIDOS: { nome: string; tipo: TipoDocumento }[] = [
  { nome: "Extrato bancário do mês", tipo: "EXTRATO_BANCARIO" },
  { nome: "Notas fiscais de entrada (fornecedores)", tipo: "NOTA_FISCAL_ENTRADA" },
  { nome: "Notas fiscais de saída / NFC-e emitidas", tipo: "NOTA_FISCAL_SAIDA" },
  { nome: "Comprovantes de despesas (aluguel, energia, água)", tipo: "COMPROVANTE_DESPESA" },
  { nome: "Folha de pagamento dos funcionários", tipo: "FOLHA_PAGAMENTO" },
]

interface Props {
  fechamentoId: string
  competencia: string
}

export function AreaDocumentos({ fechamentoId, competencia }: Props) {
  const [docs, setDocs] = useState<Documento[]>([])
  const [carregando, setCarregando] = useState(true)
  const [adicionando, setAdicionando] = useState(false)
  const [novoNome, setNovoNome] = useState("")
  const [novoTipo, setNovoTipo] = useState<TipoDocumento>("EXTRATO_BANCARIO")
  const [novaObs, setNovaObs] = useState("")
  const [salvando, setSalvando] = useState(false)
  const [aberta, setAberta] = useState(true)

  async function carregar() {
    const res = await fetch(`/api/fechamento/${fechamentoId}/documentos`)
    const data = await res.json()
    setDocs(data)
    setCarregando(false)
  }

  useEffect(() => { carregar() }, [fechamentoId])

  async function adicionar(nome: string, tipo: TipoDocumento, obs?: string) {
    setSalvando(true)
    await fetch(`/api/fechamento/${fechamentoId}/documentos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome, tipo, observacao: obs || undefined }),
    })
    await carregar()
    setNovoNome("")
    setNovaObs("")
    setAdicionando(false)
    setSalvando(false)
  }

  async function adicionarSugerido(s: { nome: string; tipo: TipoDocumento }) {
    await fetch(`/api/fechamento/${fechamentoId}/documentos`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(s),
    })
    await carregar()
  }

  async function mudarStatus(id: string, status: StatusDocumento) {
    await fetch(`/api/fechamento/${fechamentoId}/documentos`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    })
    setDocs((prev) => prev.map((d) => (d.id === id ? { ...d, status } : d)))
  }

  async function remover(id: string) {
    await fetch(`/api/fechamento/${fechamentoId}/documentos`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    })
    setDocs((prev) => prev.filter((d) => d.id !== id))
  }

  const pendentes = docs.filter((d) => d.status === "PENDENTE").length
  const recebidos = docs.filter((d) => d.status !== "PENDENTE").length

  return (
    <div className="bg-white border border-[#111]/10 mb-6">
      {/* Header */}
      <button
        className="w-full flex items-center justify-between p-5 text-left hover:bg-[#dce7dc]/20 transition-colors"
        onClick={() => setAberta(!aberta)}
      >
        <div className="flex items-center gap-3">
          <FileText size={16} className="text-[#111]" />
          <div>
            <span className="font-bold text-[#111]">Documentos do fechamento</span>
            <span className="font-mono text-xs text-[#111]/40 ml-2">/// {competencia}</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {docs.length > 0 && (
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs bg-[#dce7dc] text-[#111] px-2 py-0.5">
                {recebidos} recebidos
              </span>
              {pendentes > 0 && (
                <span className="font-mono text-xs bg-amber-100 text-amber-800 px-2 py-0.5">
                  {pendentes} pendentes
                </span>
              )}
            </div>
          )}
          <ChevronDown size={16} className={`text-[#111]/40 transition-transform ${aberta ? "rotate-180" : ""}`} />
        </div>
      </button>

      {aberta && (
        <div className="border-t border-[#111]/10">
          {/* Documentos sugeridos (se lista vazia) */}
          {docs.length === 0 && !carregando && (
            <div className="p-5 border-b border-[#111]/5">
              <p className="font-mono text-xs text-[#111]/40 mb-3">
                /// documentos comuns para esse tipo de fechamento — clique para adicionar:
              </p>
              <div className="flex flex-wrap gap-2">
                {DOCS_SUGERIDOS.map((s) => (
                  <button
                    key={s.nome}
                    onClick={() => adicionarSugerido(s)}
                    className="font-mono text-xs border border-[#111]/15 text-[#111]/60 px-3 py-1.5 hover:border-[#111] hover:text-[#111] transition-colors"
                  >
                    + {s.nome}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Lista de documentos */}
          {!carregando && docs.length > 0 && (
            <div className="divide-y divide-[#111]/5">
              {docs.map((doc) => {
                const cfg = STATUS_CONFIG[doc.status]
                const Icon = cfg.icon
                return (
                  <div key={doc.id} className="flex items-center gap-4 px-5 py-3 group">
                    {/* Status toggle */}
                    <button
                      onClick={() => {
                        const next: Record<StatusDocumento, StatusDocumento> = {
                          PENDENTE: "RECEBIDO",
                          RECEBIDO: "ANALISADO",
                          ANALISADO: "PENDENTE",
                        }
                        mudarStatus(doc.id, next[doc.status])
                      }}
                      className={`flex-shrink-0 flex items-center gap-1.5 text-xs font-mono px-2 py-1 border transition-colors ${cfg.style}`}
                      title="Clique para mudar o status"
                    >
                      <Icon size={12} />
                      {cfg.label}
                    </button>

                    {/* Nome e tipo */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-[#111] truncate">{doc.nome}</p>
                      <p className="font-mono text-xs text-[#111]/30">{TIPO_LABEL[doc.tipo]}</p>
                    </div>

                    {/* Remover */}
                    <button
                      onClick={() => remover(doc.id)}
                      className="opacity-0 group-hover:opacity-100 text-[#111]/20 hover:text-red-500 transition-all"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                )
              })}
            </div>
          )}

          {/* Formulário de novo documento */}
          {adicionando ? (
            <div className="p-5 border-t border-[#111]/5 bg-[#f5f5f0]/50">
              <p className="font-mono text-xs text-[#111]/40 mb-3">/// adicionar documento</p>
              <div className="flex gap-2 mb-2">
                <input
                  value={novoNome}
                  onChange={(e) => setNovoNome(e.target.value)}
                  placeholder="Nome do documento..."
                  className="flex-1 border border-[#111]/20 font-mono text-xs px-3 py-2 outline-none focus:border-[#111] bg-white"
                  autoFocus
                />
                <select
                  value={novoTipo}
                  onChange={(e) => setNovoTipo(e.target.value as TipoDocumento)}
                  className="border border-[#111]/20 font-mono text-xs px-3 py-2 outline-none focus:border-[#111] bg-white"
                >
                  {Object.entries(TIPO_LABEL).map(([v, l]) => (
                    <option key={v} value={v}>{l}</option>
                  ))}
                </select>
              </div>
              <input
                value={novaObs}
                onChange={(e) => setNovaObs(e.target.value)}
                placeholder="Observação (opcional)..."
                className="w-full border border-[#111]/20 font-mono text-xs px-3 py-2 outline-none focus:border-[#111] bg-white mb-3"
              />
              <div className="flex gap-2">
                <button
                  onClick={() => adicionar(novoNome, novoTipo, novaObs)}
                  disabled={!novoNome.trim() || salvando}
                  className="bg-[#111] text-white font-mono text-xs px-4 py-2 hover:bg-[#333] transition-colors disabled:opacity-40"
                >
                  {salvando ? "SALVANDO..." : "ADICIONAR →"}
                </button>
                <button
                  onClick={() => setAdicionando(false)}
                  className="font-mono text-xs text-[#111]/40 hover:text-[#111] px-3"
                >
                  cancelar
                </button>
              </div>
            </div>
          ) : (
            <div className="p-4 border-t border-[#111]/5 flex items-center gap-4">
              <button
                onClick={() => setAdicionando(true)}
                className="flex items-center gap-1.5 font-mono text-xs text-[#111]/40 hover:text-[#111] transition-colors"
              >
                <Plus size={13} /> adicionar documento
              </button>
              {docs.length > 0 && (
                <span className="font-mono text-xs text-[#111]/20">
                  · clique no status para marcar como recebido ou analisado
                </span>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
