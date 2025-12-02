import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"

interface Activity {
  id: string
  cliente: string
  accion: string
  fecha: string
  tipo: "poliza" | "pago" | "cita" | "prospecto"
}

// Datos vacíos - se llenarán con actividad real del sistema
const activities: Activity[] = []

const getBadgeVariant = (tipo: Activity["tipo"]) => {
  switch (tipo) {
    case "poliza":
      return "default"
    case "pago":
      return "secondary"
    case "cita":
      return "outline"
    case "prospecto":
      return "secondary"
    default:
      return "default"
  }
}

export function RecentActivity() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-serif text-primary">Actividad Reciente</CardTitle>
        <CardDescription className="font-sans">Últimas acciones en el sistema</CardDescription>
      </CardHeader>
      <CardContent>
        {activities.length === 0 ? (
          <div className="flex items-center justify-center h-[200px] text-muted-foreground">
            No hay actividad reciente para mostrar
          </div>
        ) : (
          <div className="space-y-4">
            {activities.map((activity) => (
              <div key={activity.id} className="flex items-center gap-4">
                <Avatar className="h-9 w-9">
                  <AvatarFallback className="bg-accent text-accent-foreground">
                    {activity.cliente
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-1">
                  <p className="text-sm font-medium leading-none">{activity.cliente}</p>
                  <p className="text-sm text-muted-foreground">{activity.accion}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <Badge variant={getBadgeVariant(activity.tipo)}>{activity.tipo}</Badge>
                  <p className="text-xs text-muted-foreground">{activity.fecha}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
