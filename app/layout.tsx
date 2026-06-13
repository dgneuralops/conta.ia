import type { Metadata } from "next"
import { Space_Mono, Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
})

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  weight: ["400", "700"],
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "ContaIA — Contabilidade Inteligente",
  description: "Pipeline de fechamento mensal com 57 agentes de IA para escritórios contábeis",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${spaceMono.variable} h-full`}>
      <body className="min-h-full flex flex-col font-[var(--font-inter)]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
