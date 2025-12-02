"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CobranzaTable } from "@/components/cobranza/cobranza-table"
import { UtilidadStats } from "@/components/cobranza/utilidad-stats"
import { UtilidadChart } from "@/components/cobranza/utilidad-chart"
import { TopClientes } from "@/components/cobranza/top-clientes"
import { useCobranzas } from "@/lib/hooks/useCobranzas"
import { usePolizas } from "@/lib/hooks/usePolizas"
import { useClientes } from "@/lib/hooks/useClientes"
import { Loader2 } from "lucide-react"

export default function CobranzaPage() {
  const { cobranzas, loading: loadingCobranzas } = useCobranzas()
  const { polizas, loading: loadingPolizas } = usePolizas()
  const { clientes, loading: loadingClientes } = useClientes()

  const loading = loadingCobranzas || loadingPolizas || loadingClientes

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-4xl font-bold text-primary">Cobranza y Utilidad</h1>
        <p className="font-sans text-muted-foreground">Gestiona pagos y analiza la rentabilidad</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : (
        <>
          <UtilidadStats polizas={polizas} cobranzas={cobranzas} />

          <Tabs defaultValue="cobranza" className="space-y-4">
            <TabsList>
              <TabsTrigger value="cobranza">Cobranza</TabsTrigger>
              <TabsTrigger value="utilidad">Análisis de Utilidad</TabsTrigger>
            </TabsList>
            <TabsContent value="cobranza" className="space-y-4">
              <CobranzaTable cobranzas={cobranzas} />
            </TabsContent>
            <TabsContent value="utilidad" className="space-y-4">
              <div className="grid gap-6 md:grid-cols-2">
                <UtilidadChart />
                <TopClientes clientes={clientes} polizas={polizas} />
              </div>
            </TabsContent>
          </Tabs>
        </>
      )}
    </div>
  )
}
