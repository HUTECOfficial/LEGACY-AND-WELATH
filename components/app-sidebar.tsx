"use client"
import {
  LayoutDashboard,
  Users,
  Calendar,
  TrendingUp,
  DollarSign,
  Bell,
  Settings,
  FileText,
  ChevronRight,
  CreditCard,
} from "lucide-react"
import { usePathname } from "next/navigation"
import Link from "next/link"

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { BrandLogo } from "@/components/brand-logo"

const menuItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    href: "/",
  },
  {
    title: "Clientes",
    icon: Users,
    href: "/clientes",
  },
  {
    title: "Agenda",
    icon: Calendar,
    href: "/agenda",
  },
  {
    title: "Prospección",
    icon: TrendingUp,
    href: "/prospeccion",
  },
  {
    title: "Cobranza",
    icon: DollarSign,
    href: "/cobranza",
  },
  {
    title: "Finanzas",
    icon: CreditCard,
    href: "/finanzas",
  },
  {
    title: "Vigencias",
    icon: Bell,
    href: "/vigencias",
  },
  {
    title: "Reportes",
    icon: FileText,
    href: "/reportes",
  },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-white/10 p-4 m-3 mb-0 rounded-2xl bg-white/5">
        <Link href="/" className="flex items-center justify-center">
          <BrandLogo variant="icon" size="md" className="hover:scale-105 transition-transform duration-300" />
        </Link>
        <div className="text-center mt-3">
          <h2 className="font-serif text-lg font-bold text-accent drop-shadow-sm">CIN CASTAÑEDA</h2>
          <p className="font-serif text-xs text-accent/80 tracking-wider">LEGACY & WEALTH</p>
        </div>
      </SidebarHeader>
      <SidebarContent className="px-3 py-4">
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-2">Menú Principal</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-1">
              {menuItems.map((item) => {
                const isActive = pathname === item.href
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton 
                      asChild 
                      isActive={isActive}
                      className={isActive 
                        ? "bg-white/10 border border-white/20 font-semibold shadow-md text-white rounded-2xl" 
                        : "hover:bg-white/5 hover:border hover:border-white/10 transition-all duration-300 text-white/80 hover:text-white rounded-2xl"}
                    >
                      <Link href={item.href} className="rounded-2xl">
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                        {isActive && <ChevronRight className="ml-auto h-4 w-4" />}
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="border-t border-white/10 p-4 m-3 mt-0 rounded-2xl bg-white/5">
        <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-3 shadow-sm">
          <Avatar className="h-10 w-10 ring-2 ring-white/20">
            <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white font-bold rounded-2xl">AD</AvatarFallback>
          </Avatar>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-semibold text-white">Admin</p>
            <p className="text-xs text-white/60 truncate">admin@crm.com</p>
          </div>
          <Link href="/configuracion" className="bg-white/5 border border-white/10 p-2 rounded-2xl hover:scale-110 hover:bg-white/10 transition-all duration-300">
            <Settings className="h-4 w-4 text-white/70 hover:text-white" />
          </Link>
        </div>
      </SidebarFooter>
    </Sidebar>
  )
}
