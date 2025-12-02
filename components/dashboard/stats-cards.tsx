import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, FileText, DollarSign, TrendingUp } from "lucide-react"

interface StatsCardsProps {
  totalClientes: number
  polizasVigentes: number
  comisionesTotales: number
  prospectos: number
}

export function StatsCards({ totalClientes, polizasVigentes, comisionesTotales, prospectos }: StatsCardsProps) {
  const stats = [
    {
      title: "Total Clientes",
      value: totalClientes,
      icon: Users,
      description: "Clientes activos",
      gradient: "from-blue-500/20 to-cyan-500/20",
      iconBg: "bg-gradient-to-br from-blue-500 to-cyan-500",
    },
    {
      title: "Pólizas Vigentes",
      value: polizasVigentes,
      icon: FileText,
      description: "Pólizas activas",
      gradient: "from-purple-500/20 to-pink-500/20",
      iconBg: "bg-gradient-to-br from-purple-500 to-pink-500",
    },
    {
      title: "Comisiones",
      value: `$${comisionesTotales.toLocaleString()}`,
      icon: DollarSign,
      description: "Total acumulado",
      gradient: "from-emerald-500/20 to-teal-500/20",
      iconBg: "bg-gradient-to-br from-emerald-500 to-teal-500",
    },
    {
      title: "Prospectos",
      value: prospectos,
      icon: TrendingUp,
      description: "En proceso",
      gradient: "from-orange-500/20 to-amber-500/20",
      iconBg: "bg-gradient-to-br from-orange-500 to-amber-500",
    },
  ]

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="relative overflow-hidden group">
          <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-foreground/80">{stat.title}</CardTitle>
            <div className={`${stat.iconBg} p-2.5 rounded-2xl shadow-lg`}>
              <stat.icon className="h-4 w-4 text-white" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">
              {stat.value}
            </div>
            <p className="text-xs text-muted-foreground mt-1">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
