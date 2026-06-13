export async function enviarMensagem(telefone: string, texto: string) {
  const base = process.env.EVOLUTION_API_URL
  const key = process.env.EVOLUTION_API_KEY
  const instance = process.env.EVOLUTION_INSTANCE

  if (!base || !key || !instance) {
    console.warn("Evolution API not configured — skipping message send")
    return null
  }

  const res = await fetch(`${base}/message/sendText/${instance}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: key },
    body: JSON.stringify({ number: telefone, textMessage: { text: texto } }),
  })
  return res.json()
}
