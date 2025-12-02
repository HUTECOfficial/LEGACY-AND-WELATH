"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Pie, PieChart, Cell, ResponsiveContainer, Legend } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import type { Poliza } from "@/lib/mock-data"
import { useMemo } from "react"

interface PoliciesByTypeProps {
  polizas: Poliza[]
}

const chartConfig = {
  cantidad: {
    label: "Cantidad",
  },
}

const COLORS = [
  "hsl(35 100% 60%)",
  "hsl(40 100% 55%)",
  "hsl(45 100% 50%)",
  "hsl(30 100% 65%)",
  "hsl(50 100% 45%)",
]

export function PoliciesByType({ polizas }: PoliciesByTypeProps) {
  const chartData = useMemo(() => {
    // Agrupar pólizas por tipo (extraído del nombre del plan)
    const tipoCount: Record<string, number> = {}
    
    polizas.filter(p => p.estado === 'vigente').forEach(poliza => {
      // Extraer tipo del nombre del plan (ej: "Plan Legacy Premium - Vida" -> "Vida")
      const tipo = poliza.nombrePlan.split('-').pop()?.trim() || 'Otro'
      tipoCount[tipo] = (tipoCount[tipo] || 0) + 1
    })

    return Object.entries(tipoCount).map(([tipo, cantidad], index) => ({
      tipo,
      cantidad,
      fill: COLORS[index % COLORS.length]
    }))
  }, [polizas])

  if (chartData.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-primary">Pólizas por Tipo</CardTitle>
          <CardDescription className="font-sans">Distribución de pólizas vigentes</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-[300px] text-muted-foreground">
            No hay pólizas vigentes para mostrar
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-serif text-primary">Pólizas por Tipo</CardTitle>
        <CardDescription className="font-sans">Distribución de pólizas vigentes</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <ChartTooltip content={<ChartTooltipContent />} />
              <Pie data={chartData} dataKey="cantidad" nameKey="tipo" cx="50%" cy="50%" outerRadius={80} label>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
