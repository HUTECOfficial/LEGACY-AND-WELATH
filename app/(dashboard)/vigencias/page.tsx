"use client"

import { VigenciasStats } from "@/components/vigencias/vigencias-stats"
import { VigenciasTimeline } from "@/components/vigencias/vigencias-timeline"
import { RenovacionesChart } from "@/components/vigencias/renovaciones-chart"
import { AlertasAutomaticas } from "@/components/vigencias/alertas-automaticas"
import { usePolizas } from "@/lib/hooks/usePolizas"
import { Loader2 } from "lucide-react"

export default function VigenciasPage() {
  const { polizas, loading } = usePolizas()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-4xl font-bold text-primary">Vigencias y Renovaciones</h1>
        <p className="font-sans text-muted-foreground">Gestiona vencimientos y planifica renovaciones</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : (
        <>
          <VigenciasStats polizas={polizas} />

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <VigenciasTimeline polizas={polizas} />
            </div>
            <AlertasAutomaticas />
          </div>

          <RenovacionesChart />
        </>
      )}
    </div>
  )
}
