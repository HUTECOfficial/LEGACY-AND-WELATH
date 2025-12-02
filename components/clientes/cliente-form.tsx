"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

interface ClienteFormProps {
  onSuccess?: () => void
}

export function ClienteForm({ onSuccess }: ClienteFormProps) {
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    empresa: "",
    estado: "prospecto",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Nuevo cliente:", formData)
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
            placeholder="Juan Pérez"
            value={formData.nombre}
            onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
            required
            className="font-sans"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email" className="text-foreground font-sans font-medium">Email</Label>
          <Input
            id="email"
            type="email"
            placeholder="juan@example.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            className="font-sans"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="telefono" className="text-foreground font-sans font-medium">Teléfono</Label>
          <Input
            id="telefono"
            placeholder="555-0101"
            value={formData.telefono}
            onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
            required
            className="font-sans"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="empresa" className="text-foreground font-sans font-medium">Empresa (opcional)</Label>
          <Input
            id="empresa"
            placeholder="Tech Solutions"
            value={formData.empresa}
            onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
            className="font-sans"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="estado" className="text-foreground font-sans font-medium">Estado</Label>
        <Select value={formData.estado} onValueChange={(value) => setFormData({ ...formData, estado: value })}>
          <SelectTrigger id="estado" className="font-sans">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="prospecto">Prospecto</SelectItem>
            <SelectItem value="activo">Activo</SelectItem>
            <SelectItem value="inactivo">Inactivo</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onSuccess} className="font-sans">
          Cancelar
        </Button>
        <Button type="submit" className="bg-success hover:bg-success/90 text-white font-sans font-semibold">
          Guardar Cliente
        </Button>
      </div>
    </form>
  )
}
