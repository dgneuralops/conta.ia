import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg"

const adapter = new PrismaPg({ connectionString: "postgresql://douglasfranca@localhost/contaia" })
const db = new PrismaClient({ adapter })

const ESCRITORIO_ID = "cmqcdjfio00007rxnduf8upqo"

const CLIENTES = [
  {
    razaoSocial: "Padaria Pão Quente Ltda",
    cnpj: "12.345.678/0001-99",
    regime: "SIMPLES_NACIONAL" as const,
    email: "financeiro@paoquente.com.br",
    telefone: "+55 11 98765-4321",
  },
  {
    razaoSocial: "Tech Solutions Desenvolvimento Ltda",
    cnpj: "23.456.789/0001-11",
    regime: "LUCRO_PRESUMIDO" as const,
    email: "admin@techsolutions.com.br",
    telefone: "+55 11 91234-5678",
  },
  {
    razaoSocial: "Clínica Saúde Total S/S",
    cnpj: "34.567.890/0001-22",
    regime: "LUCRO_PRESUMIDO" as const,
    email: "contato@saudetotal.com.br",
    telefone: "+55 11 97777-8888",
  },
  {
    razaoSocial: "Construtora Alvenaria & Cia",
    cnpj: "45.678.901/0001-33",
    regime: "LUCRO_REAL" as const,
    email: "obras@alvenaria.com.br",
    telefone: "+55 11 99888-7766",
  },
  {
    razaoSocial: "Marcos Silva MEI",
    cnpj: "56.789.012/0001-44",
    regime: "MEI" as const,
    email: "marcos@silva.com.br",
    telefone: "+55 11 96666-5544",
  },
]

const COMPETENCIAS = ["2025-01", "2025-02", "2025-03", "2025-04", "2025-05", "2025-06"]

const PIPELINE_PASSOS = [
  { numero: 1, nome: "Coleta de Documentos", agente: "documentos-pendentes" },
  { numero: 2, nome: "Cadastro de NFs", agente: "cadastro-nf" },
  { numero: 3, nome: "Apuração Tributária", agente: "apuracao-simples-nacional" },
  { numero: 4, nome: "Conciliação Bancária", agente: "conciliacao-bancaria" },
  { numero: 5, nome: "Conferência de Guias", agente: "conferencia-guia" },
  { numero: 6, nome: "Relatório Mensal", agente: "relatorio-mensal" },
  { numero: 7, nome: "Entrega ao Cliente", agente: "follow-up-cliente" },
]

const OUTPUTS_FAKE: Record<number, string> = {
  1: `/// DOCUMENTOS PENDENTES — Padaria Pão Quente Ltda — Jan/2025

✅ OBRIGATÓRIOS (enviar até dia 10/02):
- Extrato bancário Bradesco C/C 01234-5 — janeiro/2025
- Notas fiscais de compra de insumos (fornecedores)
- Cupons fiscais / NFC-e emitidos no mês
- Comprovantes de despesas (aluguel, energia, água)

📦 PENDENTES DO MÊS ANTERIOR:
- NF de serviço de manutenção de equipamentos (pendente desde dez/24)

📲 MENSAGEM WHATSAPP PARA O CLIENTE:
"Olá! Lembrete: precisamos dos documentos de janeiro até dia 10/02 para garantir que seu DAS fique dentro do prazo. Já separou os extratos e notas? Qualquer dúvida, estamos aqui. 🤝"`,

  2: `/// CLASSIFICAÇÃO DE NFs — Jan/2025

┌─────────────────────────────────────────────────────┐
│ NF    │ FORNECEDOR           │ VALOR    │ CFOP  │ CST │
├─────────────────────────────────────────────────────┤
│ 1.847 │ Moinho São Paulo     │ R$4.200  │ 1.102 │ 102 │
│ 1.848 │ Distribuidora Ovos   │ R$890    │ 1.102 │ 102 │
│ 1.849 │ Gás Industrial SA    │ R$340    │ 1.556 │ 400 │
│ 0.291 │ Leite & Cia Ltda     │ R$1.650  │ 1.102 │ 102 │
└─────────────────────────────────────────────────────┘

⚠️  ATENÇÃO: NF 1.847 sem XML anexado — solicitar ao fornecedor.
✅  3 NFs de venda emitidas — NFC-e modelo 65 — total: R$ 68.400`,

  3: `/// APURAÇÃO DAS — SIMPLES NACIONAL — Jan/2025
/// Padaria Pão Quente Ltda — CNPJ 12.345.678/0001-99

RECEITA BRUTA DO MÊS: R$ 68.400,00
RBT12 (últimos 12 meses): R$ 742.000,00

Anexo I (Comércio) — Faixa 3:
  Alíquota nominal: 9,50%
  Parcela a deduzir: R$ 13.860,00
  Alíquota efetiva: 7,63%

CÁLCULO:
  R$ 68.400 × 7,63% = R$ 5.218,92

DAS A PAGAR: R$ 5.218,92
Vencimento: 20/02/2025 — Código: 6106

✅ Comparativo: mês anterior = R$ 4.980,00 (+4,8%)
📊 Acumulado 2025: R$ 5.218,92 (1 mês)`,

  4: `/// CONCILIAÇÃO BANCÁRIA — Jan/2025
/// Bradesco C/C 01234-5

SALDO EXTRATO EM 31/01: R$ 23.450,00
SALDO RAZÃO CONTÁBIL:   R$ 23.450,00
DIFERENÇA:              R$ 0,00 ✅

ITENS CONFERIDOS:
  ✅ 47 lançamentos de débito — R$ 89.320,00
  ✅ 52 lançamentos de crédito — R$ 68.400,00
  ✅ Tarifas bancárias: R$ 89,50 (lançadas)
  ✅ IOF: R$ 12,30 (lançado)

PENDÊNCIAS: nenhuma.
CONCILIAÇÃO APROVADA ✅`,

  5: `/// CONFERÊNCIA DE GUIAS — Jan/2025

DAS Simples Nacional:
  Apurado: R$ 5.218,92
  Guia gerada: R$ 5.218,92 ✅
  Código: 6106 ✅
  Vencimento: 20/02/2025 ✅

FGTS (1 funcionário CLT):
  Apurado: R$ 280,00 (8% sobre R$ 3.500)
  Guia DAE: R$ 280,00 ✅
  Vencimento: 20/02/2025 ✅

GPS INSS (pró-labore sócio):
  Apurado: R$ 220,50
  Guia GPS: R$ 220,50 ✅

✅ TODAS AS GUIAS CONFERIDAS E APROVADAS`,

  6: `/// RELATÓRIO MENSAL — JANEIRO/2025
/// Para: Padaria Pão Quente Ltda

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 RESUMO FINANCEIRO
Receita bruta:     R$ 68.400  (+8% vs dez/24)
Total de impostos: R$  5.780  (8,5% da receita)
Resultado estimado: positivo ✅

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

⚠️  ALERTAS
• DAS vence dia 20/02 — R$ 5.218,92
• FGTS vence dia 20/02 — R$ 280,00
• Revisar NF 1.847 sem XML

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📌 PRÓXIMOS PASSOS
1. Pagar DAS até 20/02
2. Solicitar XML da NF 1.847
3. Reunião trimestral — março/25

Comentário do contador: Janeiro foi um mês sólido,
receita acima da média do 4T24. Fique atento ao
vencimento das guias semana que vem.`,

  7: `/// MENSAGEM DE ENTREGA — WhatsApp

"Olá! Fechamento de janeiro/2025 concluído ✅

📊 Receita do mês: R$ 68.400
💰 DAS a pagar: R$ 5.218,92 (vence 20/02)
💰 FGTS: R$ 280,00 (vence 20/02)

Relatório completo em anexo. Qualquer dúvida, é só chamar! 🤝

Att,
Escritório Contábil"`,
}

async function main() {
  console.log("🌱 Iniciando seed de dados demo...")

  // Limpar dados anteriores (manter usuário/escritório)
  await db.passoPipeline.deleteMany({ where: { fechamento: { cliente: { escritorioId: ESCRITORIO_ID } } } })
  await db.fechamento.deleteMany({ where: { cliente: { escritorioId: ESCRITORIO_ID } } })
  await db.mensagemWhatsapp.deleteMany({ where: { escritorioId: ESCRITORIO_ID } })
  await db.cliente.deleteMany({ where: { escritorioId: ESCRITORIO_ID } })

  for (let ci = 0; ci < CLIENTES.length; ci++) {
    const clienteData = CLIENTES[ci]
    const cliente = await db.cliente.create({
      data: { ...clienteData, escritorioId: ESCRITORIO_ID },
    })
    console.log(`  ✅ Cliente: ${cliente.razaoSocial}`)

    // Criar fechamentos para cada competência
    for (let fi = 0; fi < COMPETENCIAS.length; fi++) {
      const competencia = COMPETENCIAS[fi]
      const isLast = fi === COMPETENCIAS.length - 1
      const isPenultimate = fi === COMPETENCIAS.length - 2

      // Status: últimos 2 = em andamento/pendente, anteriores = concluído
      let fechamentoStatus: "PENDENTE" | "EM_ANDAMENTO" | "CONCLUIDO"
      let passosCompletos: number

      if (isLast) {
        fechamentoStatus = "PENDENTE"
        passosCompletos = 0
      } else if (isPenultimate) {
        fechamentoStatus = "EM_ANDAMENTO"
        passosCompletos = Math.floor(Math.random() * 4) + 2
      } else {
        fechamentoStatus = "CONCLUIDO"
        passosCompletos = 7
      }

      // Agente correto por regime para passo 3
      const agenteApuracao = (clienteData.regime === "SIMPLES_NACIONAL" || clienteData.regime === "MEI")
        ? "apuracao-simples-nacional"
        : "irpj-csll"

      const passos = PIPELINE_PASSOS.map((p) => ({
        ...p,
        agente: p.numero === 3 ? agenteApuracao : p.agente,
      }))

      const fechamento = await db.fechamento.create({
        data: {
          clienteId: cliente.id,
          competencia,
          status: fechamentoStatus,
          criadoEm: new Date(2025, fi, 1),
          passos: {
            create: passos.map((p) => {
              const concluido = p.numero <= passosCompletos
              return {
                numero: p.numero,
                nome: p.nome,
                agente: p.agente,
                status: concluido ? "CONCLUIDO" : "PENDENTE",
                output: concluido ? (OUTPUTS_FAKE[p.numero] ?? `/// ${p.nome} concluído para ${competencia}`) : null,
                iniciadoEm: concluido ? new Date(2025, fi, p.numero + 2) : null,
              }
            }),
          },
        },
      })

      if (fi % 3 === 0) console.log(`    📋 Fechamento ${competencia}: ${fechamentoStatus}`)
    }
  }

  // Criar mensagens WhatsApp de exemplo
  const mensagensDemo = [
    {
      telefone: "+55 11 98765-4321",
      mensagem: "Boa tarde! Já enviei os extratos bancários de maio. Vocês receberam?",
      urgencia: "ROTINA" as const,
      processada: true,
      respostaIa: "Olá! Sim, recebemos seus extratos. Já estamos processando o fechamento de maio. Qualquer novidade avisamos! 😊",
    },
    {
      telefone: "+55 11 91234-5678",
      mensagem: "URGENTE: preciso da certidão negativa até amanhã para fechar um contrato!",
      urgencia: "URGENTE" as const,
      processada: false,
      respostaIa: null,
    },
    {
      telefone: "+55 11 97777-8888",
      mensagem: "Quanto vou pagar de imposto esse mês? Tivemos receita alta",
      urgencia: "ROTINA" as const,
      processada: true,
      respostaIa: "Olá! Para calcular com precisão preciso dos números exatos da receita. Você pode me enviar o faturamento total do mês? Com esses dados calculo e já te dou uma estimativa.",
    },
    {
      telefone: "+55 11 99888-7766",
      mensagem: "Não consigo abrir o relatório em PDF que vocês mandaram",
      urgencia: "ROTINA" as const,
      processada: true,
      respostaIa: "Olá! Vou reenviar o relatório agora em formato diferente. Se continuar com problema me avisa que posso mandar por e-mail também!",
    },
    {
      telefone: "+55 11 96666-5544",
      mensagem: "Preciso emitir nota fiscal mas não sei como. Podem me ajudar?",
      urgencia: "ROTINA" as const,
      processada: false,
      respostaIa: null,
    },
  ]

  for (const msg of mensagensDemo) {
    await db.mensagemWhatsapp.create({
      data: { ...msg, escritorioId: ESCRITORIO_ID, criadoEm: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000) },
    })
  }
  console.log("  ✅ 5 mensagens WhatsApp criadas")

  console.log("\n✅ Seed concluído!")
  console.log(`\n📊 Resumo:`)
  console.log(`   ${CLIENTES.length} clientes`)
  console.log(`   ${CLIENTES.length * COMPETENCIAS.length} fechamentos (${COMPETENCIAS.length} meses cada)`)
  console.log(`   ${CLIENTES.length * COMPETENCIAS.length * 7} passos de pipeline`)
  console.log(`   5 mensagens WhatsApp`)
}

main()
  .catch(console.error)
  .finally(() => db.$disconnect())
