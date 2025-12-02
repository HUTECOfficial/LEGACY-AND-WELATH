"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

// Datos vacíos por defecto - se llenarán cuando tengamos campo de comisiones en pólizas
const chartData: { mes: string; comisiones: number }[] = []

const chartConfig = {
  comisiones: {
    label: "Comisiones",
    color: "hsl(142 76% 36%)", // Verde esmeralda de la marca
  },
}

export function RevenueChart() {
  if (chartData.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="font-serif text-primary">Comisiones Mensuales</CardTitle>
          <CardDescription className="font-sans">Ingresos por comisiones en los últimos 6 meses</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center h-[300px] text-muted-foreground">
            No hay datos de comisiones disponibles
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-serif text-primary">Comisiones Mensuales</CardTitle>
        <CardDescription className="font-sans">Ingresos por comisiones en los últimos 6 meses</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="mes" className="text-xs" />
              <YAxis className="text-xs" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="comisiones" fill="var(--color-comisiones)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
