import type React from "react"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"
import { ThemeToggle } from "@/components/theme-toggle"
import { Providers } from "@/components/providers"
import { Separator } from "@/components/ui/separator"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList } from "@/components/ui/breadcrumb"
import { FloatingParticles } from "@/components/ui/floating-particles"

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <Providers>
      <FloatingParticles />
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset>
          <header className="sticky top-0 z-10 flex h-16 shrink-0 items-center gap-2 liquid-glass border-b border-white/10 px-4 backdrop-blur-xl">
            <SidebarTrigger className="-ml-1" />
            <Separator orientation="vertical" className="mr-2 h-4" />
            <Breadcrumb>
              <BreadcrumbList>
                <BreadcrumbItem>
                  <BreadcrumbLink href="/" className="font-semibold">CRM</BreadcrumbLink>
                </BreadcrumbItem>
              </BreadcrumbList>
            </Breadcrumb>
            <div className="ml-auto flex items-center gap-2">
              <ThemeToggle />
            </div>
          </header>
          <main className="flex-1 p-6 relative">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-20 -right-20 w-96 h-96 rounded-full bg-gradient-to-br from-primary/20 via-accent/20 to-transparent blur-3xl animate-pulse" />
              <div className="absolute bottom-20 -left-20 w-96 h-96 rounded-full bg-gradient-to-tr from-accent/20 via-primary/20 to-transparent blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
            </div>
            <div className="relative z-10">{children}</div>
          </main>
        </SidebarInset>
      </SidebarProvider>
    </Providers>
  )
}
