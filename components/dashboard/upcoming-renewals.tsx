"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Bell } from "lucide-react"
import type { Poliza } from "@/lib/mock-data"
import { useMemo } from "react"

interface UpcomingRenewalsProps {
  polizas: Poliza[]
}

interface Renewal {
  id: string
  cliente: string
  poliza: string
  fechaVencimiento: string
  diasRestantes: number
}

export function UpcomingRenewals({ polizas }: UpcomingRenewalsProps) {
  const renewals = useMemo(() => {
    const hoy = new Date()
    const en90Dias = new Date()
    en90Dias.setDate(hoy.getDate() + 90)

    return polizas
      .filter(p => p.estado === 'vigente')
      .map(poliza => {
        // Calcular fecha de vencimiento (1 año después del inicio de vigencia)
        const fechaInicio = new Date(poliza.inicioVigencia)
        const fechaVencimiento = new Date(fechaInicio)
        fechaVencimiento.setFullYear(fechaInicio.getFullYear() + 1)

        const diasRestantes = Math.ceil((fechaVencimiento.getTime() - hoy.getTime()) / (1000 * 60 * 60 * 24))

        return {
          id: poliza.id,
          cliente: poliza.nombreCliente,
          poliza: `${poliza.numeroPoliza} - ${poliza.nombrePlan.split('-').pop()?.trim() || 'N/A'}`,
          fechaVencimiento: fechaVencimiento.toLocaleDateString('es-ES'),
          diasRestantes
        }
      })
      .filter(r => r.diasRestantes > 0 && r.diasRestantes <= 90) // Próximos 90 días
      .sort((a, b) => a.diasRestantes - b.diasRestantes)
      .slice(0, 5) // Máximo 5
  }, [polizas])

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-serif text-primary">Próximas Renovaciones</CardTitle>
        <CardDescription className="font-sans">Pólizas que vencen en los próximos 90 días</CardDescription>
      </CardHeader>
      <CardContent>
        {renewals.length === 0 ? (
          <div className="flex items-center justify-center h-[200px] text-muted-foreground">
            No hay renovaciones próximas
          </div>
        ) : (
          <div className="space-y-4">
            {renewals.map((renewal) => (
              <div key={renewal.id} className="flex items-center justify-between border-b pb-4 last:border-0 last:pb-0">
                <div className="space-y-1">
                  <p className="text-sm font-medium leading-none font-sans">{renewal.cliente}</p>
                  <p className="text-sm text-muted-foreground font-sans">{renewal.poliza}</p>
                  <p className="text-xs text-muted-foreground font-sans">Vence: {renewal.fechaVencimiento}</p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={renewal.diasRestantes <= 30 ? "destructive" : renewal.diasRestantes <= 60 ? "default" : "secondary"}>
                    {renewal.diasRestantes} días
                  </Badge>
                  <Button size="icon" variant="ghost">
                    <Bell className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
