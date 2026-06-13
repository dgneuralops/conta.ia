import { db } from "@/lib/db"
import { PLANOS } from "@/lib/stripe"

export async function verificarLimiteClientes(escritorioId: string): Promise<{
  pode: boolean
  total: number
  limite: number
  percentual: number
}> {
  const escritorio = await db.escritorio.findUnique({
    where: { id: escritorioId },
    select: { plano: true, _count: { select: { clientes: true } } },
  })

  if (!escritorio) return { pode: false, total: 0, limite: 0, percentual: 100 }

  const planoConfig = PLANOS[escritorio.plano]
  const total = escritorio._count.clientes
  const limite = planoConfig.limiteClientes
  const percentual = limite === 999999 ? 0 : (total / limite) * 100

  return { pode: total < limite, total, limite, percentual }
}
