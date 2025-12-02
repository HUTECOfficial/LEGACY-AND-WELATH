import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, DollarSign, Target, Award } from "lucide-react"
import type { Prospecto } from "@/lib/mock-data"

interface FunnelStatsProps {
  prospectos: Prospecto[]
}

export function FunnelStats({ prospectos }: FunnelStatsProps) {
  const totalProspectos = prospectos.length
  const valorTotal = prospectos.reduce((sum, p) => sum + p.valor, 0)
  const prospectosActivos = prospectos.filter((p) => !["ganado", "perdido"].includes(p.etapa)).length
  const tasaConversion = prospectos.filter((p) => p.etapa === "ganado").length

  const stats = [
    {
      title: "Total Prospectos",
      value: totalProspectos,
      icon: Target,
      description: "En el pipeline",
    },
    {
      title: "Valor Total",
      value: `$${valorTotal.toLocaleString()}`,
      icon: DollarSign,
      description: "Oportunidades",
    },
    {
      title: "Activos",
      value: prospectosActivos,
      icon: TrendingUp,
      description: "En proceso",
    },
    {
      title: "Ganados",
      value: tasaConversion,
      icon: Award,
      description: "Cerrados",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
