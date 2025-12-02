"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { mockClientes } from "@/lib/mock-data"

interface PolizaFormProps {
  onSuccess?: () => void
}

export function PolizaForm({ onSuccess }: PolizaFormProps) {
  const [formData, setFormData] = useState({
    clienteId: "",
    numeroPoliza: "",
    tipo: "",
    aseguradora: "",
    prima: "",
    comision: "",
    fechaInicio: "",
    fechaVencimiento: "",
    estado: "vigente",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("[v0] Nueva póliza:", formData)
    // Aquí se conectaría con la base de datos
    onSuccess?.()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="clienteId" className="text-foreground font-sans font-medium">Cliente</Label>
          <Select value={formData.clienteId} onValueChange={(value) => setFormData({ ...formData, clienteId: value })}>
            <SelectTrigger id="clienteId">
              <SelectValue placeholder="Seleccionar cliente" />
            </SelectTrigger>
            <SelectContent>
              {mockClientes.map((cliente) => (
                <SelectItem key={cliente.id} value={cliente.id}>
                  {cliente.nombre}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="numeroPoliza" className="text-foreground font-sans font-medium">Número de Póliza</Label>
          <Input
            id="numeroPoliza"
            placeholder="POL-2024-001"
            value={formData.numeroPoliza}
            onChange={(e) => setFormData({ ...formData, numeroPoliza: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="tipo" className="text-foreground font-sans font-medium">Tipo de Póliza</Label>
          <Select value={formData.tipo} onValueChange={(value) => setFormData({ ...formData, tipo: value })}>
            <SelectTrigger id="tipo">
              <SelectValue placeholder="Seleccionar tipo" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Vida">Vida</SelectItem>
              <SelectItem value="Auto">Auto</SelectItem>
              <SelectItem value="Gastos Médicos">Gastos Médicos</SelectItem>
              <SelectItem value="Hogar">Hogar</SelectItem>
              <SelectItem value="Empresarial">Empresarial</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="aseguradora" className="text-foreground font-sans font-medium">Aseguradora</Label>
          <Input
            id="aseguradora"
            placeholder="Seguros ABC"
            value={formData.aseguradora}
            onChange={(e) => setFormData({ ...formData, aseguradora: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="prima" className="text-foreground font-sans font-medium">Prima</Label>
          <Input
            id="prima"
            type="number"
            placeholder="5000"
            value={formData.prima}
            onChange={(e) => setFormData({ ...formData, prima: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="comision" className="text-foreground font-sans font-medium">Comisión</Label>
          <Input
            id="comision"
            type="number"
            placeholder="500"
            value={formData.comision}
            onChange={(e) => setFormData({ ...formData, comision: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="fechaInicio" className="text-foreground font-sans font-medium">Fecha de Inicio</Label>
          <Input
            id="fechaInicio"
            type="date"
            value={formData.fechaInicio}
            onChange={(e) => setFormData({ ...formData, fechaInicio: e.target.value })}
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="fechaVencimiento" className="text-foreground font-sans font-medium">Fecha de Vencimiento</Label>
          <Input
            id="fechaVencimiento"
            type="date"
            value={formData.fechaVencimiento}
            onChange={(e) => setFormData({ ...formData, fechaVencimiento: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="estado" className="text-foreground font-sans font-medium">Estado</Label>
        <Select value={formData.estado} onValueChange={(value) => setFormData({ ...formData, estado: value })}>
          <SelectTrigger id="estado">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="vigente">Vigente</SelectItem>
            <SelectItem value="vencida">Vencida</SelectItem>
            <SelectItem value="cancelada">Cancelada</SelectItem>
            <SelectItem value="renovada">Renovada</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onSuccess} className="font-sans">
          Cancelar
        </Button>
        <Button type="submit" className="bg-success hover:bg-success/90 text-white font-sans font-semibold">Guardar Póliza</Button>
      </div>
    </form>
  )
}
