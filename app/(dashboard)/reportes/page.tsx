import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Download, FileText, TrendingUp, Users, DollarSign } from "lucide-react"

export default function ReportesPage() {
  const reportes = [
    {
      titulo: "Reporte de Clientes",
      descripcion: "Lista completa de clientes con sus pólizas activas",
      icon: Users,
    },
    {
      titulo: "Reporte de Comisiones",
      descripcion: "Análisis detallado de comisiones por período",
      icon: DollarSign,
    },
    {
      titulo: "Reporte de Renovaciones",
      descripcion: "Pólizas renovadas y pendientes de renovación",
      icon: TrendingUp,
    },
    {
      titulo: "Reporte de Cobranza",
      descripcion: "Estado de pagos y cuentas por cobrar",
      icon: FileText,
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reportes</h1>
        <p className="text-muted-foreground">Genera y descarga reportes del sistema</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {reportes.map((reporte) => (
          <Card key={reporte.titulo}>
            <CardHeader>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent">
                  <reporte.icon className="h-6 w-6 text-accent-foreground" />
                </div>
                <div className="flex-1">
                  <CardTitle className="text-lg">{reporte.titulo}</CardTitle>
                  <CardDescription>{reporte.descripcion}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Button className="flex-1">
                  <Download className="mr-2 h-4 w-4" />
                  Descargar PDF
                </Button>
                <Button variant="outline" className="flex-1 bg-transparent">
                  <Download className="mr-2 h-4 w-4" />
                  Descargar Excel
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
