"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Search, RefreshCw, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { ProspectoSheet } from "@/lib/hooks/useGoogleSheetsProspectos"

interface GoogleSheetsTableProps {
  prospectos: ProspectoSheet[]
  loading: boolean
  source: string
  onRefresh: () => void
}

export function GoogleSheetsTable({ prospectos, loading, source, onRefresh }: GoogleSheetsTableProps) {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredProspectos = prospectos.filter(
    (prospecto) =>
      prospecto.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prospecto.temasInteres.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prospecto.estatus.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prospecto.fuenteReferencia.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getEstatusBadge = (estatus: string) => {
    const estatusLower = estatus.toLowerCase()
    
    if (estatusLower.includes('cierre') || estatusLower.includes('emitida')) {
      return <Badge className="font-sans bg-success text-white">{estatus}</Badge>
    }
    if (estatusLower.includes('proceso') || estatusLower.includes('inicial')) {
      return <Badge variant="outline" className="font-sans bg-blue-50 text-blue-700 border-blue-200">{estatus}</Badge>
    }
    if (estatusLower.includes('retomar') || estatusLower.includes('pendiente')) {
      return <Badge variant="outline" className="font-sans bg-yellow-50 text-yellow-700 border-yellow-200">{estatus}</Badge>
    }
    return <Badge variant="outline" className="font-sans">{estatus || 'Sin estatus'}</Badge>
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar en Google Sheets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="font-sans text-xs">
            {source === 'google-sheets' ? '🟢 Google Sheets' : '🟡 Datos locales'}
          </Badge>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onRefresh}
            disabled={loading}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Actualizar
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            asChild
          >
            <a 
              href="https://docs.google.com/spreadsheets/d/1bp9ubgWFJ_pE3bshoLTFhgCdBrjKPUxzc88TXPoykgQ/edit" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <ExternalLink className="h-4 w-4 mr-2" />
              Abrir Hoja
            </a>
          </Button>
        </div>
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
              <TableHead>Observaciones</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={10} className="text-center py-8">
                  <RefreshCw className="h-6 w-6 animate-spin mx-auto text-primary" />
                  <p className="mt-2 text-muted-foreground">Cargando datos...</p>
                </TableCell>
              </TableRow>
            ) : filteredProspectos.length === 0 ? (
              <TableRow>
                <TableCell colSpan={10} className="text-center text-muted-foreground py-8">
                  No se encontraron prospectos
                </TableCell>
              </TableRow>
            ) : (
              filteredProspectos.map((prospecto, index) => (
                <TableRow key={prospecto.id || index}>
                  <TableCell className="font-semibold font-sans">{prospecto.nombre}</TableCell>
                  <TableCell>{getEstatusBadge(prospecto.estatus)}</TableCell>
                  <TableCell className="font-sans text-sm">
                    {prospecto.primerContacto || <span className="text-muted-foreground">-</span>}
                  </TableCell>
                  <TableCell className="font-sans text-sm">
                    {prospecto.citaInicial || <span className="text-muted-foreground">-</span>}
                  </TableCell>
                  <TableCell className="font-sans text-sm max-w-xs truncate" title={prospecto.temasInteres}>
                    {prospecto.temasInteres || <span className="text-muted-foreground">-</span>}
                  </TableCell>
                  <TableCell className="font-sans text-sm">
                    {prospecto.citaCierre || <span className="text-muted-foreground">-</span>}
                  </TableCell>
                  <TableCell className="font-sans text-sm">
                    {prospecto.fuenteReferencia || <span className="text-muted-foreground">-</span>}
                  </TableCell>
                  <TableCell className="font-sans text-sm">
                    {prospecto.resultado || <span className="text-muted-foreground">-</span>}
                  </TableCell>
                  <TableCell className="font-sans text-sm">
                    {prospecto.companiaElegida || <span className="text-muted-foreground">-</span>}
                  </TableCell>
                  <TableCell className="font-sans text-sm max-w-xs truncate" title={prospecto.observaciones}>
                    {prospecto.observaciones || <span className="text-muted-foreground">-</span>}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
      
      <p className="text-xs text-muted-foreground text-right">
        {filteredProspectos.length} prospectos encontrados
      </p>
    </div>
  )
}
