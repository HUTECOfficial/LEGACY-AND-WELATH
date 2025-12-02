"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Search, CheckCircle, AlertCircle } from "lucide-react"
import type { Cobranza } from "@/lib/mock-data"
import { mockClientes, mockPolizas } from "@/lib/mock-data"

interface CobranzaTableProps {
  cobranzas: Cobranza[]
}

export function CobranzaTable({ cobranzas }: CobranzaTableProps) {
  const [searchTerm, setSearchTerm] = useState("")

  const getClienteNombre = (clienteId: string) => {
    const cliente = mockClientes.find((c) => c.id === clienteId)
    return cliente?.nombre || "Desconocido"
  }

  const getPolizaNumero = (polizaId: string) => {
    const poliza = mockPolizas.find((p) => p.id === polizaId)
    return poliza?.numeroPoliza || "N/A"
  }

  const filteredCobranzas = cobranzas.filter((cobranza) => {
    const clienteNombre = getClienteNombre(cobranza.clienteId).toLowerCase()
    const polizaNumero = getPolizaNumero(cobranza.polizaId).toLowerCase()
    return clienteNombre.includes(searchTerm.toLowerCase()) || polizaNumero.includes(searchTerm.toLowerCase())
  })

  const getEstadoBadge = (estado: Cobranza["estado"]) => {
    switch (estado) {
      case "pendiente":
        return <Badge variant="secondary">Pendiente</Badge>
      case "pagado":
        return <Badge variant="default">Pagado</Badge>
      case "vencido":
        return <Badge variant="destructive">Vencido</Badge>
    }
  }

  const getDiasRestantes = (fechaVencimiento: string) => {
    const hoy = new Date()
    const vencimiento = new Date(fechaVencimiento)
    const diferencia = Math.ceil((vencimiento.getTime() - hoy.getTime()) / (1000 * 60 * 60 * 24))
    return diferencia
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar cobranzas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Cliente</TableHead>
              <TableHead>Póliza</TableHead>
              <TableHead>Monto</TableHead>
              <TableHead>Vencimiento</TableHead>
              <TableHead>Días Restantes</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredCobranzas.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center text-muted-foreground">
                  No se encontraron cobranzas
                </TableCell>
              </TableRow>
            ) : (
              filteredCobranzas.map((cobranza) => {
                const diasRestantes = getDiasRestantes(cobranza.fechaVencimiento)
                return (
                  <TableRow key={cobranza.id}>
                    <TableCell className="font-medium">{getClienteNombre(cobranza.clienteId)}</TableCell>
                    <TableCell>{getPolizaNumero(cobranza.polizaId)}</TableCell>
                    <TableCell className="font-semibold">${cobranza.monto.toLocaleString()}</TableCell>
                    <TableCell>{new Date(cobranza.fechaVencimiento).toLocaleDateString("es-ES")}</TableCell>
                    <TableCell>
                      {cobranza.estado === "pagado" ? (
                        <span className="text-muted-foreground">-</span>
                      ) : diasRestantes < 0 ? (
                        <span className="text-destructive font-medium">{Math.abs(diasRestantes)} días vencido</span>
                      ) : (
                        <span className={diasRestantes <= 7 ? "text-destructive font-medium" : ""}>
                          {diasRestantes} días
                        </span>
                      )}
                    </TableCell>
                    <TableCell>{getEstadoBadge(cobranza.estado)}</TableCell>
                    <TableCell className="text-right">
                      {cobranza.estado === "pendiente" && (
                        <Button size="sm" variant="outline">
                          <CheckCircle className="mr-2 h-4 w-4" />
                          Marcar Pagado
                        </Button>
                      )}
                      {cobranza.estado === "vencido" && (
                        <Button size="sm" variant="outline">
                          <AlertCircle className="mr-2 h-4 w-4" />
                          Recordar
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                )
              })
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
