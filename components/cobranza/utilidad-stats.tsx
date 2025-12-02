import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { DollarSign, TrendingUp, Percent, PiggyBank } from "lucide-react"
import type { Poliza, Cobranza } from "@/lib/mock-data"

interface UtilidadStatsProps {
  polizas: Poliza[]
  cobranzas: Cobranza[]
}

export function UtilidadStats({ polizas, cobranzas }: UtilidadStatsProps) {
  const totalPrimas = polizas.reduce((sum, p) => sum + p.prima, 0)
  const totalComisiones = polizas.reduce((sum, p) => sum + p.comision, 0)
  const porcentajeComision = totalPrimas > 0 ? ((totalComisiones / totalPrimas) * 100).toFixed(1) : 0
  const cobranzasPendientes = cobranzas.filter((c) => c.estado === "pendiente").reduce((sum, c) => sum + c.monto, 0)

  const stats = [
    {
      title: "Total Primas",
      value: `$${totalPrimas.toLocaleString()}`,
      icon: DollarSign,
      description: "Suma de todas las primas",
    },
    {
      title: "Total Comisiones",
      value: `$${totalComisiones.toLocaleString()}`,
      icon: TrendingUp,
      description: "Ingresos generados",
    },
    {
      title: "% Comisión",
      value: `${porcentajeComision}%`,
      icon: Percent,
      description: "Promedio de comisión",
    },
    {
      title: "Por Cobrar",
      value: `$${cobranzasPendientes.toLocaleString()}`,
      icon: PiggyBank,
      description: "Pendientes de pago",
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
