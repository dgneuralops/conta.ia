import NextAuth from "next-auth"
import { PrismaAdapter } from "@auth/prisma-adapter"
import Credentials from "next-auth/providers/credentials"
import { db } from "@/lib/db"
import bcrypt from "bcryptjs"
import { z } from "zod"

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(db),
  session: { strategy: "jwt" },
  pages: { signIn: "/login" },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.escritorioId = (user as any).escritorioId
        token.papel = (user as any).papel
      }
      return token
    },
    async session({ session, token }) {
      if (session.user) {
        ;(session.user as any).id = token.sub
        ;(session.user as any).escritorioId = token.escritorioId
        ;(session.user as any).papel = token.papel
      }
      return session
    },
  },
  providers: [
    Credentials({
      async authorize(credentials) {
        const parsed = z
          .object({ email: z.string().email(), senha: z.string().min(6) })
          .safeParse(credentials)
        if (!parsed.success) return null

        const usuario = await db.usuario.findUnique({
          where: { email: parsed.data.email },
          include: { escritorio: true },
        })
        if (!usuario || !usuario.senha) return null

        const senhaOk = await bcrypt.compare(parsed.data.senha, usuario.senha)
        if (!senhaOk) return null

        return {
          id: usuario.id,
          email: usuario.email,
          name: usuario.nome,
          escritorioId: usuario.escritorioId,
          papel: usuario.papel,
        }
      },
    }),
  ],
})
