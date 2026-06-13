import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export default auth((req) => {
  const { pathname } = req.nextUrl

  const publicPaths = [
    "/",
    "/login",
    "/cadastro",
    "/simulador",
  ]
  const publicApiPaths = [
    "/api/auth",
    "/api/simulador",
    "/api/leads",
    "/api/whatsapp/webhook",
    "/api/stripe/webhook",
  ]

  const isPublic =
    publicPaths.some((p) => pathname === p || pathname.startsWith(p + "/")) ||
    publicApiPaths.some((p) => pathname.startsWith(p))

  if (isPublic) return NextResponse.next()

  if (!req.auth) {
    return NextResponse.redirect(new URL("/login", req.url))
  }

  return NextResponse.next()
})

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
}
