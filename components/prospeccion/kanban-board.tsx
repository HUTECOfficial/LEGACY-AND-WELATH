"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Mail, Phone, Building, MoreVertical } from "lucide-react"
import type { Prospecto } from "@/lib/mock-data"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

interface KanbanBoardProps {
  prospectos: Prospecto[]
}

const etapas = [
  { id: "contacto", nombre: "Contacto Inicial", color: "bg-blue-500" },
  { id: "calificado", nombre: "Calificado", color: "bg-purple-500" },
  { id: "propuesta", nombre: "Propuesta", color: "bg-yellow-500" },
  { id: "negociacion", nombre: "Negociación", color: "bg-orange-500" },
  { id: "ganado", nombre: "Ganado", color: "bg-green-500" },
  { id: "perdido", nombre: "Perdido", color: "bg-red-500" },
]

export function KanbanBoard({ prospectos }: KanbanBoardProps) {
  const getProspectosPorEtapa = (etapa: string) => {
    return prospectos.filter((p) => p.etapa === etapa)
  }

  const getTotalValorEtapa = (etapa: string) => {
    return getProspectosPorEtapa(etapa).reduce((sum, p) => sum + p.valor, 0)
  }

  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {etapas.map((etapa) => {
        const prospectosEtapa = getProspectosPorEtapa(etapa.id)
        const totalValor = getTotalValorEtapa(etapa.id)

        return (
          <div key={etapa.id} className="flex-shrink-0 w-80">
            <Card>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`h-3 w-3 rounded-full ${etapa.color}`} />
                    <CardTitle className="text-sm font-medium">{etapa.nombre}</CardTitle>
                  </div>
                  <Badge variant="secondary">{prospectosEtapa.length}</Badge>
                </div>
                <p className="text-xs text-muted-foreground">Total: ${totalValor.toLocaleString()}</p>
              </CardHeader>
              <CardContent className="space-y-3">
                {prospectosEtapa.length === 0 ? (
                  <div className="text-center py-8 text-sm text-muted-foreground">Sin prospectos</div>
                ) : (
                  prospectosEtapa.map((prospecto) => (
                    <Card key={prospecto.id} className="cursor-pointer hover:shadow-md transition-shadow">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between mb-2">
                          <h4 className="font-medium text-sm">{prospecto.nombre}</h4>
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon" className="h-6 w-6">
                                <MoreVertical className="h-3 w-3" />
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem>Ver detalles</DropdownMenuItem>
                              <DropdownMenuItem>Editar</DropdownMenuItem>
                              <DropdownMenuItem>Mover a...</DropdownMenuItem>
                              <DropdownMenuItem className="text-destructive">Eliminar</DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </div>
                        <div className="space-y-2">
                          {prospecto.empresa && (
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              <Building className="h-3 w-3" />
                              {prospecto.empresa}
                            </div>
                          )}
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Mail className="h-3 w-3" />
                            {prospecto.email}
                          </div>
                          <div className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Phone className="h-3 w-3" />
                            {prospecto.telefono}
                          </div>
                        </div>
                        <div className="mt-3 pt-3 border-t flex items-center justify-between">
                          <span className="text-sm font-semibold text-accent">${prospecto.valor.toLocaleString()}</span>
                          <span className="text-xs text-muted-foreground">
                            {new Date(prospecto.fechaCreacion).toLocaleDateString("es-ES")}
                          </span>
                        </div>
                        {prospecto.notas && (
                          <p className="mt-2 text-xs text-muted-foreground line-clamp-2">{prospecto.notas}</p>
                        )}
                      </CardContent>
                    </Card>
                  ))
                )}
              </CardContent>
            </Card>
          </div>
        )
      })}
    </div>
  )
}
