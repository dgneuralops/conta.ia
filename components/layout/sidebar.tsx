"use client"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"
import { LayoutDashboard, Users, FileText, MessageSquare, Settings, Zap } from "lucide-react"

const nav = [
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/clientes", icon: Users, label: "Clientes" },
  { href: "/fechamento", icon: FileText, label: "Fechamentos" },
  { href: "/whatsapp", icon: MessageSquare, label: "WhatsApp" },
  { href: "/configuracoes", icon: Settings, label: "Configurações" },
]

export function Sidebar() {
  const path = usePathname()
  return (
    <aside className="w-56 h-screen fixed left-0 top-0 bg-[#111] flex flex-col border-r border-[#222] z-50">
      <div className="p-6 border-b border-[#222]">
        <span className="font-mono font-bold text-white text-lg tracking-tight">ContaIA</span>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {nav.map(({ href, icon: Icon, label }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
              path.startsWith(href)
                ? "bg-white text-black"
                : "text-gray-400 hover:text-white hover:bg-white/10"
            )}
          >
            <Icon size={16} />
            {label}
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-[#222]">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Zap size={12} className="text-yellow-400" />
          <span>57 agentes ativos</span>
        </div>
      </div>
    </aside>
  )
}
