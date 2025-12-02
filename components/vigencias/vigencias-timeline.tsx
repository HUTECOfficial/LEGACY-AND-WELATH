"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Bell, Calendar, AlertTriangle, CheckCircle } from "lucide-react"
import type { Poliza } from "@/lib/mock-data"

interface VigenciasTimelineProps {
  polizas: Poliza[]
}

export function VigenciasTimeline({ polizas }: VigenciasTimelineProps) {
  const getDiasRestantes = (inicioVigencia: string) => {
    const hoy = new Date()
    const inicio = new Date(inicioVigencia)
    const vencimiento = new Date(inicio)
    vencimiento.setFullYear(inicio.getFullYear() + 1) // Vence 1 año después
    const diferencia = Math.ceil((vencimiento.getTime() - hoy.getTime()) / (1000 * 60 * 60 * 24))
    return diferencia
  }

  const polizasConDias = polizas
    .filter((p) => p.estado === "vigente")
    .map((p) => ({
      ...p,
      diasRestantes: getDiasRestantes(p.inicioVigencia),
    }))
    .filter((p) => p.diasRestantes <= 90) // Solo próximos 90 días
    .sort((a, b) => a.diasRestantes - b.diasRestantes)

  const getUrgenciaColor = (dias: number) => {
    if (dias <= 7) return "text-destructive"
    if (dias <= 30) return "text-orange-500"
    if (dias <= 60) return "text-yellow-500"
    return "text-muted-foreground"
  }

  const getUrgenciaIcon = (dias: number) => {
    if (dias <= 7) return <AlertTriangle className="h-4 w-4 text-destructive" />
    if (dias <= 30) return <Bell className="h-4 w-4 text-orange-500" />
    return <Calendar className="h-4 w-4 text-muted-foreground" />
  }

  const getUrgenciaBadge = (dias: number) => {
    if (dias <= 7) return <Badge variant="destructive">Urgente</Badge>
    if (dias <= 30) return <Badge className="bg-orange-500">Próximo</Badge>
    if (dias <= 60) return <Badge variant="secondary">Planificar</Badge>
    return <Badge variant="outline">Normal</Badge>
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Línea de Tiempo de Vencimientos</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {polizasConDias.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <CheckCircle className="h-12 w-12 mx-auto mb-2 text-green-500" />
              <p>No hay pólizas próximas a vencer</p>
            </div>
          ) : (
            polizasConDias.map((poliza) => {
              const fechaVencimiento = new Date(poliza.inicioVigencia)
              fechaVencimiento.setFullYear(fechaVencimiento.getFullYear() + 1)
              const tipo = poliza.nombrePlan.split('-').pop()?.trim() || 'N/A'
              
              return (
                <div key={poliza.id} className="flex items-start gap-4 p-4 rounded-lg border">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                    {getUrgenciaIcon(poliza.diasRestantes)}
                  </div>
                  <div className="flex-1 space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-sans font-medium">{poliza.nombreCliente}</h4>
                        <p className="font-sans text-sm text-muted-foreground">
                          {poliza.numeroPoliza} - {tipo}
                        </p>
                      </div>
                      {getUrgenciaBadge(poliza.diasRestantes)}
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <div>
                        <span className="font-sans text-muted-foreground">Vence: </span>
                        <span className="font-sans font-medium">
                          {fechaVencimiento.toLocaleDateString("es-ES")}
                        </span>
                      </div>
                      <div className={getUrgenciaColor(poliza.diasRestantes)}>
                        <span className="font-sans font-semibold">{poliza.diasRestantes}</span> días restantes
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground font-sans">
                      <span>Forma de pago: {poliza.formaPago}</span>
                      <span>•</span>
                      <span>Moneda: {poliza.moneda}</span>
                    </div>
                  </div>
                  <Button size="sm" className="bg-success hover:bg-success/90 text-white">Renovar</Button>
                </div>
              )
            })
          )}
        </div>
      </CardContent>
    </Card>
  )
}
