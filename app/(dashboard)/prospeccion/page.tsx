"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus, Loader2 } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { KanbanBoard } from "@/components/prospeccion/kanban-board"
import { ProspectoForm } from "@/components/prospeccion/prospecto-form"
import { FunnelStats } from "@/components/prospeccion/funnel-stats"
import { ProspectosTable } from "@/components/prospeccion/prospectos-table"
import { useProspectos } from "@/lib/hooks/useProspectos"

export default function ProspeccionPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const { prospectos, loading } = useProspectos()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-4xl font-bold text-primary">Listado de Prospectos/Leads</h1>
          <p className="font-sans text-muted-foreground">Gestión de pipeline y seguimiento de oportunidades</p>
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

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : (
        <>
          <FunnelStats prospectos={prospectos} />

          <Tabs defaultValue="tabla" className="space-y-4">
            <TabsList>
              <TabsTrigger value="tabla">Vista de Tabla</TabsTrigger>
              <TabsTrigger value="kanban">Vista Kanban</TabsTrigger>
            </TabsList>
            <TabsContent value="tabla" className="space-y-4">
              <ProspectosTable prospectos={prospectos} />
            </TabsContent>
            <TabsContent value="kanban" className="space-y-4">
              <KanbanBoard prospectos={prospectos} />
            </TabsContent>
          </Tabs>
        </>
      )}
    </div>
  )
}
