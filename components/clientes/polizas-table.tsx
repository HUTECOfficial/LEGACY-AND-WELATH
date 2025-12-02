"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, Eye, Edit, Trash2 } from "lucide-react"
import type { Poliza } from "@/lib/mock-data"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { PolizaForm } from "./poliza-form"
import { PolizaDetailDialog } from "./poliza-detail-dialog"

interface PolizasTableProps {
  polizas: Poliza[]
}

export function PolizasTable({ polizas }: PolizasTableProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedPoliza, setSelectedPoliza] = useState<Poliza | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)

  const filteredPolizas = polizas.filter(
    (poliza) =>
      poliza.numeroPoliza.toLowerCase().includes(searchTerm.toLowerCase()) ||
      poliza.nombreCliente.toLowerCase().includes(searchTerm.toLowerCase()) ||
      poliza.nombrePlan.toLowerCase().includes(searchTerm.toLowerCase()) ||
      poliza.necesidadAtendida.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getEstadoBadge = (estado: Poliza["estado"]) => {
    switch (estado) {
      case "vigente":
        return <Badge variant="default">Vigente</Badge>
      case "vencida":
        return <Badge variant="destructive">Vencida</Badge>
      case "cancelada":
        return <Badge variant="secondary">Cancelada</Badge>
      case "renovada":
        return <Badge variant="outline">Renovada</Badge>
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar pólizas..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Nueva Póliza
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Agregar Nueva Póliza</DialogTitle>
              <DialogDescription>Completa la información de la póliza</DialogDescription>
            </DialogHeader>
            <PolizaForm onSuccess={() => setIsDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>No. Póliza</TableHead>
              <TableHead>Inicio Vigencia</TableHead>
              <TableHead>Cliente</TableHead>
              <TableHead>Necesidad Atendida</TableHead>
              <TableHead>Plan</TableHead>
              <TableHead>Moneda</TableHead>
              <TableHead>Forma de Pago</TableHead>
              <TableHead>Medio de Pago</TableHead>
              <TableHead>Fecha Pago/Cobro</TableHead>
              <TableHead>Estado</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredPolizas.length === 0 ? (
              <TableRow>
                <TableCell colSpan={11} className="text-center text-muted-foreground">
                  No se encontraron pólizas
                </TableCell>
              </TableRow>
            ) : (
              filteredPolizas.map((poliza) => (
                <TableRow key={poliza.id}>
                  <TableCell className="font-medium font-sans">{poliza.numeroPoliza}</TableCell>
                  <TableCell className="font-sans">{new Date(poliza.inicioVigencia).toLocaleDateString("es-ES")}</TableCell>
                  <TableCell className="font-semibold font-sans">{poliza.nombreCliente}</TableCell>
                  <TableCell className="font-sans text-sm">{poliza.necesidadAtendida}</TableCell>
                  <TableCell className="font-sans text-sm">{poliza.nombrePlan}</TableCell>
                  <TableCell className="font-sans">
                    <Badge variant="outline" className="font-sans">{poliza.moneda}</Badge>
                  </TableCell>
                  <TableCell className="font-sans text-sm">{poliza.formaPago}</TableCell>
                  <TableCell className="font-sans text-sm">{poliza.medioPago}</TableCell>
                  <TableCell className="font-sans text-sm">{poliza.fechaPagoCobro}</TableCell>
                  <TableCell>{poliza.estado && getEstadoBadge(poliza.estado)}</TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        title="Ver detalles"
                        onClick={() => {
                          setSelectedPoliza(poliza)
                          setIsDetailOpen(true)
                        }}
                      >
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" title="Editar">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" title="Eliminar">
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <PolizaDetailDialog 
        poliza={selectedPoliza}
        open={isDetailOpen}
        onOpenChange={setIsDetailOpen}
      />
    </div>
  )
}
