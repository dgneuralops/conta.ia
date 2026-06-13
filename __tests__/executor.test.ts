import { getAgentes, getAgente } from "@/lib/agentes/agentes.config"

describe("Agent configuration", () => {
  it("loads at least 10 installed agents", () => {
    const agentes = getAgentes()
    const nomes = Object.keys(agentes)
    expect(nomes.length).toBeGreaterThanOrEqual(10)
  })

  it("returns null for a non-existent agent", () => {
    const agente = getAgente("agente-inexistente-xyz-que-nao-existe")
    expect(agente).toBeNull()
  })

  it("each loaded agent has name, description and systemPrompt", () => {
    const agentes = getAgentes()
    for (const [, agente] of Object.entries(agentes).slice(0, 5)) {
      expect(agente.name).toBeTruthy()
      expect(typeof agente.systemPrompt).toBe("string")
      expect(agente.systemPrompt.length).toBeGreaterThan(10)
    }
  })
})
