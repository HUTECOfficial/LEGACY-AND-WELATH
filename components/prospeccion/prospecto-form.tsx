"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface ProspectoFormProps {
  onSuccess?: () => void
}

export function ProspectoForm({ onSuccess }: ProspectoFormProps) {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    empresa: "",
    etapa: "contacto",
    valor: "",
    notas: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Nuevo prospecto:", formData)
    // Aquí se conectaría con la base de datos
    onSuccess?.()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="nombre" className="text-foreground font-sans font-medium">Nombre completo</Label>
          <Input
            id="nombre"
            placeholder="Laura Fernández"
            value={formData.nombre}
            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email" className="text-foreground font-sans font-medium">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="laura@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="telefono" className="text-foreground font-sans font-medium">Teléfono</Label>
          <Input
            id="telefono"
            placeholder="555-0201"
            value={formData.telefono}
            onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="empresa" className="text-foreground font-sans font-medium">Empresa (opcional)</Label>
          <Input
            id="empresa"
            placeholder="StartUp Inc"
            value={formData.empresa}
            onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="etapa" className="text-foreground font-sans font-medium">Etapa</Label>
          <Select value={formData.etapa} onValueChange={(value) => setFormData({ ...formData, etapa: value })}>
            <SelectTrigger id="etapa">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="contacto">Contacto Inicial</SelectItem>
              <SelectItem value="calificado">Calificado</SelectItem>
              <SelectItem value="propuesta">Propuesta</SelectItem>
              <SelectItem value="negociacion">Negociación</SelectItem>
              <SelectItem value="ganado">Ganado</SelectItem>
              <SelectItem value="perdido">Perdido</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="valor" className="text-foreground font-sans font-medium">Valor estimado</Label>
          <Input
            id="valor"
            type="number"
            placeholder="6000"
            value={formData.valor}
            onChange={(e) => setFormData({ ...formData, valor: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="notas" className="text-foreground font-sans font-medium">Notas (opcional)</Label>
        <Textarea
          id="notas"
          placeholder="Información adicional sobre el prospecto..."
          value={formData.notas}
          onChange={(e) => setFormData({ ...formData, notas: e.target.value })}
          rows={3}
        />
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onSuccess} className="font-sans">
          Cancelar
        </Button>
        <Button type="submit" className="bg-success hover:bg-success/90 text-white font-sans font-semibold">Guardar Prospecto</Button>
      </div>
    </form>
  )
}
