"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Search, RefreshCw, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { ProspectoSheet } from "@/lib/hooks/useGoogleSheetsProspectos"

interface GoogleSheetsContactosTableProps {
  contactos: ProspectoSheet[]
  loading: boolean
  source: string
  onRefresh: () => void
}

export function GoogleSheetsContactosTable({ contactos, loading, source, onRefresh }: GoogleSheetsContactosTableProps) {
  const [searchTerm, setSearchTerm] = useState("")

  const filteredContactos = contactos.filter(
    (contacto) =>
      contacto.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contacto.temasInteres.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contacto.estatus.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contacto.fuenteReferencia.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getEstatusBadge = (estatus: string) => {
    if (!estatus) return null
    
    const estatusLower = estatus.toLowerCase()
    
    if (estatusLower.includes('cierre') || estatusLower.includes('emitida')) {
      return <Badge className="font-sans bg-success text-white text-xs">{estatus}</Badge>
    }
    if (estatusLower.includes('proceso') || estatusLower.includes('inicial')) {
      return <Badge variant="outline" className="font-sans bg-blue-50 text-blue-700 border-blue-200 text-xs">{estatus}</Badge>
    }
    if (estatusLower.includes('retomar') || estatusLower.includes('pendiente')) {
      return <Badge variant="outline" className="font-sans bg-yellow-50 text-yellow-700 border-yellow-200 text-xs">{estatus}</Badge>
    }
    return <Badge variant="outline" className="font-sans text-xs">{estatus}</Badge>
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Buscar contactos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-9"
          />
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="font-sans text-xs">
            {source === 'google-sheets' ? '🟢 Conectado' : '🟡 Datos locales'}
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

      <div className="rounded-md border bg-background">
        <div className="overflow-x-auto max-w-full">
          <Table className="min-w-[1200px]">
            <TableHeader>
              <TableRow>
                <TableHead className="sticky left-0 bg-background z-10 min-w-[150px]">Nombre</TableHead>
                <TableHead className="min-w-[200px]">Estatus</TableHead>
                <TableHead className="min-w-[100px] whitespace-nowrap">Primer Contacto</TableHead>
                <TableHead className="min-w-[100px] whitespace-nowrap">Cita Inicial</TableHead>
                <TableHead className="min-w-[180px] whitespace-nowrap">Temas de Interés</TableHead>
                <TableHead className="min-w-[100px] whitespace-nowrap">Cita de Cierre</TableHead>
                <TableHead className="min-w-[140px] whitespace-nowrap">Fuente de Referencia</TableHead>
                <TableHead className="min-w-[100px]">Resultado</TableHead>
                <TableHead className="min-w-[130px] whitespace-nowrap">Compañía Elegida</TableHead>
                <TableHead className="min-w-[200px]">Observaciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={10} className="text-center py-8">
                    <RefreshCw className="h-6 w-6 animate-spin mx-auto text-primary" />
                    <p className="mt-2 text-muted-foreground">Cargando contactos...</p>
                  </TableCell>
                </TableRow>
              ) : filteredContactos.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={10} className="text-center text-muted-foreground py-8">
                    No se encontraron contactos
                  </TableCell>
                </TableRow>
              ) : (
                filteredContactos.map((contacto, index) => (
                  <TableRow key={contacto.id || index}>
                    <TableCell className="sticky left-0 bg-background z-10 font-semibold font-sans">{contacto.nombre}</TableCell>
                    <TableCell className="whitespace-nowrap">{getEstatusBadge(contacto.estatus)}</TableCell>
                    <TableCell className="font-sans text-sm whitespace-nowrap">
                      {contacto.primerContacto || <span className="text-muted-foreground">-</span>}
                    </TableCell>
                    <TableCell className="font-sans text-sm whitespace-nowrap">
                      {contacto.citaInicial || <span className="text-muted-foreground">-</span>}
                    </TableCell>
                    <TableCell className="font-sans text-sm whitespace-nowrap">
                      {contacto.temasInteres || <span className="text-muted-foreground">-</span>}
                    </TableCell>
                    <TableCell className="font-sans text-sm whitespace-nowrap">
                      {contacto.citaCierre || <span className="text-muted-foreground">-</span>}
                    </TableCell>
                    <TableCell className="font-sans text-sm whitespace-nowrap">
                      {contacto.fuenteReferencia || <span className="text-muted-foreground">-</span>}
                    </TableCell>
                    <TableCell className="font-sans text-sm whitespace-nowrap">
                      {contacto.resultado || <span className="text-muted-foreground">-</span>}
                    </TableCell>
                    <TableCell className="font-sans text-sm whitespace-nowrap">
                      {contacto.companiaElegida || <span className="text-muted-foreground">-</span>}
                    </TableCell>
                    <TableCell className="font-sans text-sm max-w-[250px]" title={contacto.observaciones}>
                      <span className="line-clamp-2">{contacto.observaciones || <span className="text-muted-foreground">-</span>}</span>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>
      
      <p className="text-xs text-muted-foreground text-right">
        {filteredContactos.length} contactos encontrados
      </p>
    </div>
  )
}
