import { PIPELINE_STEPS, resolverAgente } from "@/lib/agentes/pipeline"

describe("Pipeline steps", () => {
  it("has exactly 7 steps", () => {
    expect(PIPELINE_STEPS).toHaveLength(7)
  })

  it("steps are numbered 1 through 7", () => {
    const numeros = PIPELINE_STEPS.map((s) => s.numero)
    expect(numeros).toEqual([1, 2, 3, 4, 5, 6, 7])
  })

  it("step 3 selects apuracao-simples-nacional for Simples Nacional", () => {
    const step3 = PIPELINE_STEPS.find((s) => s.numero === 3)!
    const agente = resolverAgente(step3, {
      razaoSocial: "Empresa Teste",
      regime: "SIMPLES_NACIONAL",
      competencia: "2026-05",
    })
    expect(agente).toBe("apuracao-simples-nacional")
  })

  it("step 3 selects irpj-csll for Lucro Presumido", () => {
    const step3 = PIPELINE_STEPS.find((s) => s.numero === 3)!
    const agente = resolverAgente(step3, {
      razaoSocial: "Empresa Teste",
      regime: "LUCRO_PRESUMIDO",
      competencia: "2026-05",
    })
    expect(agente).toBe("irpj-csll")
  })

  it("each step generates a non-empty message", () => {
    const ctx = {
      razaoSocial: "Padaria Teste Ltda",
      regime: "SIMPLES_NACIONAL",
      competencia: "2026-05",
      cnpj: "00.000.000/0001-00",
    }
    for (const step of PIPELINE_STEPS) {
      const msg = step.gerarMensagem(ctx)
      expect(msg.length).toBeGreaterThan(20)
      expect(msg).toContain("2026-05")
    }
  })
})
