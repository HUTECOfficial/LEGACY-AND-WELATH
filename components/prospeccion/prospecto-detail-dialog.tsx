"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import type { Prospecto } from "@/lib/mock-data"
import { Calendar, Building2, Target, TrendingUp, User, FileText, Award } from "lucide-react"

interface ProspectoDetailDialogProps {
  prospecto: Prospecto | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ProspectoDetailDialog({ prospecto, open, onOpenChange }: ProspectoDetailDialogProps) {
  if (!prospecto) return null

  const getEstatusBadge = (estatus: string) => {
    switch (estatus) {
      case "Nuevo":
        return <Badge variant="outline" className="font-sans bg-blue-50 text-blue-700 border-blue-200 text-base px-3 py-1">Nuevo</Badge>
      case "Contactado":
        return <Badge variant="outline" className="font-sans bg-cyan-50 text-cyan-700 border-cyan-200 text-base px-3 py-1">Contactado</Badge>
      case "Calificado":
        return <Badge variant="outline" className="font-sans bg-purple-50 text-purple-700 border-purple-200 text-base px-3 py-1">Calificado</Badge>
      case "Propuesta":
        return <Badge variant="outline" className="font-sans bg-yellow-50 text-yellow-700 border-yellow-200 text-base px-3 py-1">Propuesta</Badge>
      case "Negociación":
        return <Badge variant="outline" className="font-sans bg-orange-50 text-orange-700 border-orange-200 text-base px-3 py-1">Negociación</Badge>
      case "Ganado":
        return <Badge className="font-sans bg-success text-success-foreground text-base px-3 py-1">Ganado</Badge>
      case "Perdido":
        return <Badge variant="destructive" className="font-sans text-base px-3 py-1">Perdido</Badge>
      case "En seguimiento":
        return <Badge variant="secondary" className="font-sans text-base px-3 py-1">En seguimiento</Badge>
      default:
        return <Badge variant="outline" className="font-sans text-base px-3 py-1">{estatus}</Badge>
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="font-serif text-3xl text-primary">
              Detalle de Prospecto
            </DialogTitle>
            {getEstatusBadge(prospecto.estatus)}
          </div>
          <p className="font-sans text-lg font-medium text-accent">{prospecto.nombre}</p>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Información de Contacto */}
          <Card>
            <CardHeader>
              <CardTitle className="font-serif text-xl text-primary flex items-center gap-2">
                <User className="w-5 h-5" />
                Información de Contacto
              </CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="font-sans text-sm text-muted-foreground">Nombre Completo</p>
                <p className="font-sans text-base font-semibold">{prospecto.nombre}</p>
              </div>
              {prospecto.email && (
                <div>
                  <p className="font-sans text-sm text-muted-foreground">Email</p>
                  <p className="font-sans text-base">{prospecto.email}</p>
                </div>
              )}
              {prospecto.telefono && (
                <div>
                  <p className="font-sans text-sm text-muted-foreground">Teléfono</p>
                  <p className="font-sans text-base">{prospecto.telefono}</p>
                </div>
              )}
              {prospecto.empresa && (
                <div>
                  <p className="font-sans text-sm text-muted-foreground">Empresa</p>
                  <p className="font-sans text-base flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-primary" />
                    {prospecto.empresa}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Timeline de Contacto */}
          <Card>
            <CardHeader>
              <CardTitle className="font-serif text-xl text-primary flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                Timeline de Contacto
              </CardTitle>
              <CardDescription className="font-sans">
                Historial de interacciones y citas
              </CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <p className="font-sans text-sm text-muted-foreground">Primer Contacto</p>
                <p className="font-sans text-base font-medium">
                  {prospecto.primerContacto ? new Date(prospecto.primerContacto).toLocaleDateString("es-ES", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  }) : "-"}
                </p>
              </div>
              <div>
                <p className="font-sans text-sm text-muted-foreground">Cita Inicial</p>
                <p className="font-sans text-base font-medium">
                  {prospecto.citaInicial ? new Date(prospecto.citaInicial).toLocaleDateString("es-ES", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  }) : "-"}
                </p>
              </div>
              <div>
                <p className="font-sans text-sm text-muted-foreground">Cita de Cierre</p>
                <p className="font-sans text-base font-medium">
                  {prospecto.citaCierre && prospecto.citaCierre !== "Pendiente" 
                    ? new Date(prospecto.citaCierre).toLocaleDateString("es-ES", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })
                    : <span className="text-muted-foreground">Pendiente</span>}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Temas de Interés */}
          <Card className="border-accent/20">
            <CardHeader>
              <CardTitle className="font-serif text-xl text-primary flex items-center gap-2">
                <Target className="w-5 h-5 text-accent" />
                Temas de Interés
              </CardTitle>
              <CardDescription className="font-sans">
                Productos y servicios de interés para el prospecto
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
                <p className="font-sans text-base leading-relaxed">{prospecto.temasInteres}</p>
              </div>
            </CardContent>
          </Card>

          {/* Fuente y Resultado */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-xl text-primary flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Fuente de Referencia
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-sans text-base">{prospecto.fuenteReferencia}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-xl text-primary flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Resultado
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-sans text-base">{prospecto.resultado}</p>
              </CardContent>
            </Card>
          </div>

          {/* Compañía Elegida */}
          {prospecto.companiaElegida && prospecto.companiaElegida !== "N/A" && (
            <Card className="border-success/20">
              <CardHeader>
                <CardTitle className="font-serif text-xl text-primary flex items-center gap-2">
                  <Award className="w-5 h-5 text-success" />
                  Compañía Elegida
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-success/5 border border-success/20 rounded-lg p-4">
                  <p className="font-sans text-lg font-semibold text-success">{prospecto.companiaElegida}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Observaciones y Comentarios */}
          {prospecto.observaciones && (
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="font-serif text-xl text-primary">
                  Observaciones y Comentarios
                </CardTitle>
                <CardDescription className="font-sans">
                  Notas importantes y seguimiento del prospecto
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                  <p className="font-sans text-base leading-relaxed">{prospecto.observaciones}</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
