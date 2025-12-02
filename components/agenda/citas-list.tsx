"use client"

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Calendar, Clock, User } from 'lucide-react'
import { Cita } from '@/lib/services/citas.service'

interface CitasListProps {
  citas: Cita[]
  selectedDate?: Date
}

export function CitasList({ citas, selectedDate }: CitasListProps) {
  // Filtrar citas para el día seleccionado o mostrar todas
  const filteredCitas = selectedDate
    ? citas.filter(cita => {
        const citaDate = new Date(cita.fecha)
        return citaDate.toDateString() === selectedDate.toDateString()
      })
    : citas

  // Ordenar por fecha y hora
  const sortedCitas = filteredCitas.sort((a, b) => {
    const dateA = new Date(a.fecha)
    const dateB = new Date(b.fecha)
    return dateA.getTime() - dateB.getTime()
  })

  const today = new Date().toDateString()
  const todayCitas = citas.filter(cita => {
    const citaDate = new Date(cita.fecha)
    return citaDate.toDateString() === today
  })

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Calendar className="h-5 w-5" />
          Próximas Citas
          <Badge variant="secondary" className="ml-2">
            {sortedCitas.length}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {sortedCitas.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Calendar className="h-12 w-12 mx-auto mb-2 opacity-50" />
              <p>No hay citas agendadas</p>
              {selectedDate && (
                <p className="text-sm">para {selectedDate.toLocaleDateString()}</p>
              )}
            </div>
          ) : (
            sortedCitas.map((cita) => (
              <div
                key={cita.id}
                className="p-3 border rounded-lg hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <User className="h-4 w-4 text-muted-foreground" />
                      <p className="font-medium">{cita.clienteId || 'Sin cliente'}</p>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {cita.notas || 'Sin descripción'}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {new Date(cita.fecha).toLocaleDateString()}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {new Date(cita.fecha).toLocaleTimeString([], { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </div>
                    </div>
                  </div>
                  <Badge 
                    variant={cita.estado === 'completada' ? 'default' : 'secondary'}
                  >
                    {cita.estado === 'completada' ? 'Completada' : cita.estado === 'cancelada' ? 'Cancelada' : 'Pendiente'}
                  </Badge>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Resumen de hoy */}
        {todayCitas.length > 0 && (
          <div className="mt-6 pt-4 border-t">
            <h4 className="font-medium mb-2 text-sm text-muted-foreground">Hoy</h4>
            <div className="space-y-2">
              {todayCitas.slice(0, 3).map((cita) => (
                <div key={cita.id} className="flex items-center gap-2 text-sm">
                  <Clock className="h-3 w-3 text-muted-foreground" />
                  <span>
                    {new Date(cita.fecha).toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })} - {cita.clienteId || 'Sin cliente'}
                  </span>
                </div>
              ))}
              {todayCitas.length > 3 && (
                <p className="text-xs text-muted-foreground">
                  +{todayCitas.length - 3} más
                </p>
              )}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
