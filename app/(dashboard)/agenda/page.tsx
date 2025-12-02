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
import { CitasList } from "@/components/agenda/citas-list"
import { CitaForm } from "@/components/agenda/cita-form"
import { CalendarEmbed } from "@/components/agenda/calendar-embed"
import { useCitas } from "@/lib/hooks/useCitas"

export default function AgendaPage() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>()
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const { citas, loading } = useCitas()

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-4xl font-bold text-primary">Agenda</h1>
          <p className="font-sans text-muted-foreground">Gestión de citas y eventos</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-success hover:bg-success/90 text-white font-sans font-semibold">
              <Plus className="mr-2 h-4 w-4" />
              Nueva Cita
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="font-serif text-2xl text-primary">Agendar Nueva Cita</DialogTitle>
              <DialogDescription className="font-sans">Registra una nueva cita en el sistema</DialogDescription>
            </DialogHeader>
            <CitaForm onSuccess={() => setIsDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-12">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <CalendarEmbed />
          </div>
          <div>
            <CitasList citas={citas} selectedDate={selectedDate} />
          </div>
        </div>
      )}
    </div>
  )
}
