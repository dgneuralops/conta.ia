import fs from "fs"
import path from "path"

export interface AgenteConfig {
  name: string
  description: string
  systemPrompt: string
}

const AGENTS_DIR = path.join(process.env.HOME || "", ".claude", "agents")

function carregarAgente(nomeArquivo: string): AgenteConfig | null {
  try {
    const conteudo = fs.readFileSync(path.join(AGENTS_DIR, nomeArquivo), "utf-8")
    const match = conteudo.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
    if (!match) return null
    const frontmatter = match[1]
    const systemPrompt = match[2].trim()
    const nameMatch = frontmatter.match(/^name:\s*(.+)$/m)
    const descMatch = frontmatter.match(/^description:\s*([\s\S]*?)(?=\n\w|\n---)/m)
    if (!nameMatch) return null
    return {
      name: nameMatch[1].trim(),
      description: descMatch?.[1]?.trim() ?? "",
      systemPrompt,
    }
  } catch {
    return null
  }
}

let _cache: Record<string, AgenteConfig> | null = null

export function getAgentes(): Record<string, AgenteConfig> {
  if (_cache) return _cache
  _cache = {}
  if (!fs.existsSync(AGENTS_DIR)) return _cache
  const arquivos = fs.readdirSync(AGENTS_DIR).filter((f) => f.endsWith(".md"))
  for (const f of arquivos) {
    const agente = carregarAgente(f)
    if (agente) _cache[agente.name] = agente
  }
  return _cache
}

export function getAgente(nome: string): AgenteConfig | null {
  return getAgentes()[nome] ?? null
}
