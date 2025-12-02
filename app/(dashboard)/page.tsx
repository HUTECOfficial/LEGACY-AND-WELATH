"use client"

import { StatsCards } from "@/components/dashboard/stats-cards"
import { RevenueChart } from "@/components/dashboard/revenue-chart"
import { PoliciesByType } from "@/components/dashboard/policies-by-type"
import { RecentActivity } from "@/components/dashboard/recent-activity"
import { UpcomingRenewals } from "@/components/dashboard/upcoming-renewals"
import { useClientes } from "@/lib/hooks/useClientes"
import { usePolizas } from "@/lib/hooks/usePolizas"
import { useProspectos } from "@/lib/hooks/useProspectos"
import { Loader2 } from "lucide-react"

export default function DashboardPage() {
  const { clientes, loading: loadingClientes } = useClientes()
  const { polizas, loading: loadingPolizas } = usePolizas()
  const { prospectos, loading: loadingProspectos } = useProspectos()

  const loading = loadingClientes || loadingPolizas || loadingProspectos

  // Calcular estadísticas
  const totalClientes = clientes.filter((c) => c.estado === "activo").length
  const polizasVigentes = polizas.filter((p) => p.estado === "vigente").length
  const comisionesTotales = 0 // Actualizar cuando tengamos el campo de comisión
  const totalProspectos = prospectos.length

  return (
    <div className="space-y-8">
      <div className="relative">
        <div className="absolute -top-4 -left-4 w-32 h-32 bg-gradient-to-br from-primary/30 to-accent/30 rounded-full blur-3xl" />
        <div className="relative">
          <h1 className="font-serif text-5xl font-bold tracking-tight text-primary mb-2">
            Dashboard
          </h1>
          <p className="font-sans text-muted-foreground text-lg font-medium">Resumen general de tu negocio</p>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : (
        <>
          <StatsCards
            totalClientes={totalClientes}
            polizasVigentes={polizasVigentes}
            comisionesTotales={comisionesTotales}
            prospectos={totalProspectos}
          />

          <div className="grid gap-6 md:grid-cols-2">
            <RevenueChart />
            <PoliciesByType polizas={polizas} />
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <RecentActivity />
            <UpcomingRenewals polizas={polizas} />
          </div>
        </>
      )}
    </div>
  )
}
