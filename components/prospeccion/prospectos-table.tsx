"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Search, Plus, Eye, Edit, Trash2 } from "lucide-react"
import type { Prospecto } from "@/lib/mock-data"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { ProspectoForm } from "./prospecto-form"
import { ProspectoDetailDialog } from "./prospecto-detail-dialog"

interface ProspectosTableProps {
  prospectos: Prospecto[]
}

export function ProspectosTable({ prospectos }: ProspectosTableProps) {
  const [searchTerm, setSearchTerm] = useState("")
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [selectedProspecto, setSelectedProspecto] = useState<Prospecto | null>(null)
  const [isDetailOpen, setIsDetailOpen] = useState(false)

  const filteredProspectos = prospectos.filter(
    (prospecto) =>
      prospecto.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prospecto.temasInteres.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prospecto.fuenteReferencia.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prospecto.estatus.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getEstatusBadge = (estatus: Prospecto["estatus"]) => {
    switch (estatus) {
      case "Nuevo":
        return <Badge variant="outline" className="font-sans bg-blue-50 text-blue-700 border-blue-200">Nuevo</Badge>
      case "Contactado":
        return <Badge variant="outline" className="font-sans bg-cyan-50 text-cyan-700 border-cyan-200">Contactado</Badge>
      case "Calificado":
        return <Badge variant="outline" className="font-sans bg-purple-50 text-purple-700 border-purple-200">Calificado</Badge>
      case "Propuesta":
        return <Badge variant="outline" className="font-sans bg-yellow-50 text-yellow-700 border-yellow-200">Propuesta</Badge>
      case "Negociación":
        return <Badge variant="outline" className="font-sans bg-orange-50 text-orange-700 border-orange-200">Negociación</Badge>
      case "Ganado":
        return <Badge className="font-sans bg-success text-success-foreground">Ganado</Badge>
      case "Perdido":
        return <Badge variant="destructive" className="font-sans">Perdido</Badge>
      case "En seguimiento":
        return <Badge variant="secondary" className="font-sans">En seguimiento</Badge>
      default:
        return <Badge variant="outline" className="font-sans">{estatus}</Badge>
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar prospectos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-success hover:bg-success/90 text-white font-sans font-semibold">
              <Plus className="mr-2 h-4 w-4" />
              Nuevo Prospecto
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl text-primary">Agregar Nuevo Prospecto</DialogTitle>
              <DialogDescription className="font-sans">Completa la información del prospecto/lead</DialogDescription>
            </DialogHeader>
            <ProspectoForm onSuccess={() => setIsDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      <div className="rounded-md border overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Nombre</TableHead>
              <TableHead>Estatus</TableHead>
              <TableHead>Primer Contacto</TableHead>
              <TableHead>Cita Inicial</TableHead>
              <TableHead>Temas de Interés</TableHead>
              <TableHead>Cita de Cierre</TableHead>
              <TableHead>Fuente de Referencia</TableHead>
              <TableHead>Resultado</TableHead>
              <TableHead>Compañía Elegida</TableHead>
              <TableHead className="text-right">Acciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredProspectos.length === 0 ? (
              <TableRow>
                <TableCell colSpan={10} className="text-center text-muted-foreground">
                  No se encontraron prospectos
                </TableCell>
              </TableRow>
            ) : (
              filteredProspectos.map((prospecto) => (
                <TableRow key={prospecto.id}>
                  <TableCell className="font-semibold font-sans">{prospecto.nombre}</TableCell>
                  <TableCell>{getEstatusBadge(prospecto.estatus)}</TableCell>
                  <TableCell className="font-sans text-sm">
                    {prospecto.primerContacto ? new Date(prospecto.primerContacto).toLocaleDateString("es-ES") : "-"}
                  </TableCell>
                  <TableCell className="font-sans text-sm">
                    {prospecto.citaInicial ? new Date(prospecto.citaInicial).toLocaleDateString("es-ES") : "-"}
                  </TableCell>
                  <TableCell className="font-sans text-sm max-w-xs truncate" title={prospecto.temasInteres}>
                    {prospecto.temasInteres}
                  </TableCell>
                  <TableCell className="font-sans text-sm">
                    {prospecto.citaCierre && prospecto.citaCierre !== "Pendiente" 
                      ? new Date(prospecto.citaCierre).toLocaleDateString("es-ES") 
                      : <span className="text-muted-foreground">Pendiente</span>}
                  </TableCell>
                  <TableCell className="font-sans text-sm">{prospecto.fuenteReferencia}</TableCell>
                  <TableCell className="font-sans text-sm max-w-xs truncate" title={prospecto.resultado}>
                    {prospecto.resultado}
                  </TableCell>
                  <TableCell className="font-sans text-sm">
                    {prospecto.companiaElegida === "N/A" || prospecto.companiaElegida === "Por definir" || prospecto.companiaElegida === "Evaluando opciones" ? (
                      <span className="text-muted-foreground">{prospecto.companiaElegida}</span>
                    ) : (
                      <span className="font-medium">{prospecto.companiaElegida}</span>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        title="Ver detalles"
                        onClick={() => {
                          setSelectedProspecto(prospecto)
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

      <ProspectoDetailDialog 
        prospecto={selectedProspecto}
        open={isDetailOpen}
        onOpenChange={setIsDetailOpen}
      />
    </div>
  )
}
