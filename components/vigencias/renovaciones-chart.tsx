"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Line, LineChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"

const chartData = [
  { mes: "Ene", renovaciones: 12, nuevas: 8 },
  { mes: "Feb", renovaciones: 15, nuevas: 10 },
  { mes: "Mar", renovaciones: 18, nuevas: 12 },
  { mes: "Abr", renovaciones: 14, nuevas: 9 },
  { mes: "May", renovaciones: 20, nuevas: 15 },
  { mes: "Jun", renovaciones: 22, nuevas: 18 },
]

const chartConfig = {
  renovaciones: {
    label: "Renovaciones",
    color: "hsl(35 100% 60%)",
  },
  nuevas: {
    label: "Nuevas Pólizas",
    color: "hsl(45 100% 50%)",
  },
}

export function RenovacionesChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Tendencia de Renovaciones</CardTitle>
        <CardDescription>Comparación de renovaciones vs nuevas pólizas</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis dataKey="mes" className="text-xs" />
              <YAxis className="text-xs" />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="renovaciones"
                stroke="var(--color-renovaciones)"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
              <Line type="monotone" dataKey="nuevas" stroke="var(--color-nuevas)" strokeWidth={2} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
