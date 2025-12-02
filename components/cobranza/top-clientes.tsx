import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import type { Cliente, Poliza } from "@/lib/mock-data"

interface TopClientesProps {
  clientes: Cliente[]
  polizas: Poliza[]
}

export function TopClientes({ clientes, polizas }: TopClientesProps) {
  const clientesConUtilidad = clientes
    .map((cliente) => {
      const polizasCliente = polizas.filter((p) => p.clienteId === cliente.id)
      const totalComisiones = polizasCliente.reduce((sum, p) => sum + p.comision, 0)
      const cantidadPolizas = polizasCliente.length
      return {
        ...cliente,
        totalComisiones,
        cantidadPolizas,
      }
    })
    .filter((c) => c.totalComisiones > 0)
    .sort((a, b) => b.totalComisiones - a.totalComisiones)
    .slice(0, 5)

  return (
    <Card>
      <CardHeader>
        <CardTitle>Top Clientes</CardTitle>
        <CardDescription>Clientes con mayor utilidad generada</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {clientesConUtilidad.map((cliente, index) => (
            <div key={cliente.id} className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-accent text-accent-foreground font-semibold">
                {index + 1}
              </div>
              <Avatar className="h-9 w-9">
                <AvatarFallback className="bg-muted">
                  {cliente.nombre
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 space-y-1">
                <p className="text-sm font-medium leading-none">{cliente.nombre}</p>
                <p className="text-xs text-muted-foreground">{cliente.empresa || cliente.email}</p>
              </div>
              <div className="flex flex-col items-end gap-1">
                <p className="text-sm font-semibold text-accent">${cliente.totalComisiones.toLocaleString()}</p>
                <Badge variant="secondary">{cliente.cantidadPolizas} pólizas</Badge>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
