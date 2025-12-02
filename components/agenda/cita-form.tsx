"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useCitas } from "@/lib/hooks/useCitas"
import { Loader2 } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

interface CitaFormProps {
  onSuccess?: () => void
}

export function CitaForm({ onSuccess }: CitaFormProps) {
  const [formData, setFormData] = useState({
    titulo: "",
    clienteId: "",
    notas: "",
    fecha: "",
    hora: "",
    tipo: "reunion" as const,
    estado: "pendiente" as const,
  })
  const [loading, setLoading] = useState(false)
  
  const { createCita } = useCitas()
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // Combinar fecha y hora
      const fechaHora = new Date(`${formData.fecha}T${formData.hora}`)
      
      // Guardar en Supabase
      await createCita({
        titulo: formData.titulo,
        clienteId: formData.clienteId,
        notas: formData.notas,
        fecha: formData.fecha,
        hora: formData.hora,
        tipo: formData.tipo,
        estado: formData.estado,
      })

      toast({
        title: "Cita creada",
        description: "La cita se ha agendado correctamente",
      })

      // Reset form
      setFormData({
        titulo: "",
        clienteId: "",
        notas: "",
        fecha: "",
        hora: "",
        tipo: "reunion",
        estado: "pendiente",
      })

      onSuccess?.()
    } catch (error) {
      console.error('Error creating appointment:', error)
      toast({
        title: "Error",
        description: "No se pudo crear la cita. Intenta de nuevo.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="titulo" className="text-foreground font-sans font-medium">Título</Label>
        <Input
          id="titulo"
          placeholder="Título de la cita"
          value={formData.titulo}
          onChange={(e) => setFormData({ ...formData, titulo: e.target.value })}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="clienteId" className="text-foreground font-sans font-medium">Cliente</Label>
        <Input
          id="clienteId"
          placeholder="ID o nombre del cliente"
          value={formData.clienteId}
          onChange={(e) => setFormData({ ...formData, clienteId: e.target.value })}
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="notas" className="text-foreground font-sans font-medium">Notas</Label>
        <Textarea
          id="notas"
          placeholder="Notas adicionales..."
          value={formData.notas}
          onChange={(e) => setFormData({ ...formData, notas: e.target.value })}
          rows={2}
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="fecha" className="text-foreground font-sans font-medium">Fecha</Label>
          <Input
            id="fecha"
            type="date"
            value={formData.fecha}
            onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="hora" className="text-foreground font-sans font-medium">Hora</Label>
          <Input
            id="hora"
            type="time"
            value={formData.hora}
            onChange={(e) => setFormData({ ...formData, hora: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="tipo" className="text-foreground font-sans font-medium">Tipo</Label>
          <Select value={formData.tipo} onValueChange={(value: any) => setFormData({ ...formData, tipo: value })}>
            <SelectTrigger id="tipo">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="reunion">Reunión</SelectItem>
              <SelectItem value="llamada">Llamada</SelectItem>
              <SelectItem value="seguimiento">Seguimiento</SelectItem>
              <SelectItem value="renovacion">Renovación</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="estado" className="text-foreground font-sans font-medium">Estado</Label>
          <Select value={formData.estado} onValueChange={(value: any) => setFormData({ ...formData, estado: value })}>
            <SelectTrigger id="estado">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pendiente">Pendiente</SelectItem>
              <SelectItem value="completada">Completada</SelectItem>
              <SelectItem value="cancelada">Cancelada</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onSuccess} className="font-sans">
          Cancelar
        </Button>
        <Button type="submit" disabled={loading} className="bg-success hover:bg-success/90 text-white font-sans font-semibold">
          {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Agendar Cita
        </Button>
      </div>
    </form>
  )
}
