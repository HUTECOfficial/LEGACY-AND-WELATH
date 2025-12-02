import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, Bell, Calendar, TrendingUp } from "lucide-react"
import type { Poliza } from "@/lib/mock-data"

interface VigenciasStatsProps {
  polizas: Poliza[]
}

export function VigenciasStats({ polizas }: VigenciasStatsProps) {
  const getDiasRestantes = (fechaVencimiento: string) => {
    const hoy = new Date()
    const vencimiento = new Date(fechaVencimiento)
    return Math.ceil((vencimiento.getTime() - hoy.getTime()) / (1000 * 60 * 60 * 24))
  }

  const polizasVigentes = polizas.filter((p) => p.estado === "vigente")

  const urgentes = polizasVigentes.filter((p) => getDiasRestantes(p.fechaVencimiento) <= 7).length
  const proximas = polizasVigentes.filter((p) => {
    const dias = getDiasRestantes(p.fechaVencimiento)
    return dias > 7 && dias <= 30
  }).length
  const planificar = polizasVigentes.filter((p) => {
    const dias = getDiasRestantes(p.fechaVencimiento)
    return dias > 30 && dias <= 60
  }).length
  const totalVigentes = polizasVigentes.length

  const stats = [
    {
      title: "Urgentes",
      value: urgentes,
      icon: AlertTriangle,
      description: "Vencen en 7 días",
      color: "text-destructive",
    },
    {
      title: "Próximas",
      value: proximas,
      icon: Bell,
      description: "Vencen en 30 días",
      color: "text-orange-500",
    },
    {
      title: "Planificar",
      value: planificar,
      icon: Calendar,
      description: "Vencen en 60 días",
      color: "text-yellow-500",
    },
    {
      title: "Total Vigentes",
      value: totalVigentes,
      icon: TrendingUp,
      description: "Pólizas activas",
      color: "text-muted-foreground",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${stat.color}`}>{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
