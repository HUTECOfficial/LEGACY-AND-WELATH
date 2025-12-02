"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Legend } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const chartData = [
  { mes: "Ene", primas: 18000, comisiones: 1800 },
  { mes: "Feb", primas: 22000, comisiones: 2200 },
  { mes: "Mar", primas: 25000, comisiones: 2500 },
  { mes: "Abr", primas: 28000, comisiones: 2800 },
  { mes: "May", primas: 24000, comisiones: 2400 },
  { mes: "Jun", primas: 30000, comisiones: 3000 },
]

const chartConfig = {
  primas: {
    label: "Primas",
    color: "hsl(40 100% 55%)",
  },
  comisiones: {
    label: "Comisiones",
    color: "hsl(35 100% 60%)",
  },
}

export function UtilidadChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Primas vs Comisiones</CardTitle>
        <CardDescription>Comparación mensual de primas y comisiones generadas</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="mes" className="text-xs" />
              <YAxis className="text-xs" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Legend />
              <Bar dataKey="primas" fill="var(--color-primas)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="comisiones" fill="var(--color-comisiones)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
