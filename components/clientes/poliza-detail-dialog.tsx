"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import type { Poliza } from "@/lib/mock-data"
import { Calendar, CreditCard, DollarSign, FileText, TrendingUp, User } from "lucide-react"

interface PolizaDetailDialogProps {
  poliza: Poliza | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function PolizaDetailDialog({ poliza, open, onOpenChange }: PolizaDetailDialogProps) {
  if (!poliza) return null

  const getEstadoBadge = (estado?: string) => {
    switch (estado) {
      case "vigente":
        return <Badge className="bg-success text-success-foreground font-sans">Vigente</Badge>
      case "vencida":
        return <Badge variant="destructive" className="font-sans">Vencida</Badge>
      case "cancelada":
        return <Badge variant="secondary" className="font-sans">Cancelada</Badge>
      case "renovada":
        return <Badge variant="outline" className="font-sans">Renovada</Badge>
      default:
        return null
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="font-serif text-3xl text-primary">
              Detalle de Póliza
            </DialogTitle>
            {poliza.estado && getEstadoBadge(poliza.estado)}
          </div>
          <p className="font-sans text-lg font-medium text-accent">{poliza.numeroPoliza}</p>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Información del Cliente */}
          <Card>
            <CardHeader>
              <CardTitle className="font-serif text-xl text-primary flex items-center gap-2">
                <User className="w-5 h-5" />
                Información del Cliente
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="font-sans text-sm text-muted-foreground">Nombre del Cliente</p>
                <p className="font-sans text-lg font-semibold">{poliza.nombreCliente}</p>
              </div>
              <Separator />
              <div>
                <p className="font-sans text-sm text-muted-foreground">Necesidad Atendida</p>
                <p className="font-sans text-base">{poliza.necesidadAtendida}</p>
              </div>
            </CardContent>
          </Card>

          {/* Información del Plan */}
          <Card>
            <CardHeader>
              <CardTitle className="font-serif text-xl text-primary flex items-center gap-2">
                <FileText className="w-5 h-5" />
                Información del Plan
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="font-sans text-sm text-muted-foreground">Nombre del Plan</p>
                <p className="font-sans text-base font-medium">{poliza.nombrePlan}</p>
              </div>
              <div>
                <p className="font-sans text-sm text-muted-foreground">Inicio de Vigencia</p>
                <p className="font-sans text-base flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  {new Date(poliza.inicioVigencia).toLocaleDateString("es-ES", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Información de Pago */}
          <Card>
            <CardHeader>
              <CardTitle className="font-serif text-xl text-primary flex items-center gap-2">
                <DollarSign className="w-5 h-5" />
                Información de Pago
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="font-sans text-sm text-muted-foreground">Moneda</p>
                <Badge variant="outline" className="font-sans text-base mt-1">
                  {poliza.moneda}
                </Badge>
              </div>
              <div>
                <p className="font-sans text-sm text-muted-foreground">Forma de Pago</p>
                <p className="font-sans text-base font-medium">{poliza.formaPago}</p>
              </div>
              <div>
                <p className="font-sans text-sm text-muted-foreground">Medio de Pago</p>
                <p className="font-sans text-base flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-accent" />
                  {poliza.medioPago}
                </p>
              </div>
              <div>
                <p className="font-sans text-sm text-muted-foreground">Fecha de Pago/Cobro</p>
                <p className="font-sans text-base font-medium text-success">{poliza.fechaPagoCobro}</p>
              </div>
            </CardContent>
          </Card>

          {/* Alternativas de Inversión */}
          {poliza.alternativasInversion && poliza.alternativasInversion !== "N/A" && (
            <Card className="border-accent/20">
              <CardHeader>
                <CardTitle className="font-serif text-xl text-primary flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-success" />
                  Alternativas de Inversión Vigentes
                </CardTitle>
                <CardDescription className="font-sans">
                  Opciones de inversión asociadas a esta póliza
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-success/5 border border-success/20 rounded-lg p-4">
                  <p className="font-sans text-base">{poliza.alternativasInversion}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Observaciones y Necesidades Pendientes */}
          {poliza.observaciones && (
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="font-serif text-xl text-primary">
                  Observaciones y Necesidades Pendientes
                </CardTitle>
                <CardDescription className="font-sans">
                  Notas importantes y seguimiento
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                  <p className="font-sans text-base leading-relaxed">{poliza.observaciones}</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
