"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ClientesTable } from "@/components/clientes/clientes-table"
import { PolizasTable } from "@/components/clientes/polizas-table"
import { GoogleSheetsContactosTable } from "@/components/clientes/google-sheets-contactos-table"
import { useClientes } from "@/lib/hooks/useClientes"
import { usePolizas } from "@/lib/hooks/usePolizas"
import { useGoogleSheetsProspectos } from "@/lib/hooks/useGoogleSheetsProspectos"
import { Loader2 } from "lucide-react"

export default function ClientesPage() {
  const { clientes, loading: loadingClientes } = useClientes()
  const { polizas, loading: loadingPolizas } = usePolizas()
  const { 
    prospectos: contactos, 
    loading: loadingContactos, 
    source,
    refresh: refreshContactos 
  } = useGoogleSheetsProspectos()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-4xl font-bold text-primary">Concentrado de Clientes</h1>
        <p className="font-sans text-muted-foreground">Gestión patrimonial y seguimiento de pólizas</p>
      </div>

      <Tabs defaultValue="contactos" className="space-y-4">
        <TabsList>
          <TabsTrigger value="contactos">📊 Contactos (Google Sheets)</TabsTrigger>
          <TabsTrigger value="clientes">Clientes (CRM)</TabsTrigger>
          <TabsTrigger value="polizas">Pólizas</TabsTrigger>
        </TabsList>
        
        <TabsContent value="contactos" className="space-y-4">
          <GoogleSheetsContactosTable 
            contactos={contactos} 
            loading={loadingContactos}
            source={source}
            onRefresh={refreshContactos}
          />
        </TabsContent>
        
        <TabsContent value="clientes" className="space-y-4">
          {loadingClientes ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <ClientesTable clientes={clientes} />
          )}
        </TabsContent>
        
        <TabsContent value="polizas" className="space-y-4">
          {loadingPolizas ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <PolizasTable polizas={polizas} />
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}
