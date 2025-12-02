"use client"

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useSheetsData } from '@/lib/hooks/useSheetsData'
import { Income } from '@/lib/types/finanzas'
import { formatCurrency } from '@/lib/utils'
import { RefreshCw, TrendingUp, Calendar, DollarSign } from 'lucide-react'

export function IncomeTable() {
  const { loading, error, data, refreshData } = useSheetsData()
  const [filter, setFilter] = useState<'todos' | 'pendientes' | 'confirmados'>('todos')

  const filteredIncomes = data?.incomes.filter(income => {
    if (filter === 'todos') return true
    if (filter === 'pendientes') return income.estatus !== 'Confirmado'
    if (filter === 'confirmados') return income.estatus === 'Confirmado'
    return true
  }) || []

  const totalFiltered = filteredIncomes.reduce((sum, income) => sum + income.monto, 0)

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Ingresos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <RefreshCw className="animate-spin h-6 w-6" />
          </div>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-red-600">
            <DollarSign className="h-5 w-5" />
            Error al cargar ingresos
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-red-600">{error}</p>
          <Button onClick={refreshData} className="mt-2">
            Reintentar
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5 text-green-600" />
            Ingresos
            <Badge variant="secondary" className="ml-2">
              {filteredIncomes.length} registros
            </Badge>
          </CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={refreshData}
            disabled={loading}
          >
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          </Button>
        </div>
        <div className="flex gap-2 mt-4">
          {(['todos', 'pendientes', 'confirmados'] as const).map((filterType) => (
            <Button
              key={filterType}
              variant={filter === filterType ? 'default' : 'outline'}
              size="sm"
              onClick={() => setFilter(filterType)}
            >
              {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
            </Button>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Resumen */}
          <div className="grid grid-cols-3 gap-4 p-4 bg-green-50 rounded-lg">
            <div className="text-center">
              <p className="text-sm text-green-600 font-medium">Total Ingresos</p>
              <p className="text-2xl font-bold text-green-700">
                {formatCurrency(totalFiltered)}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-green-600 font-medium">Promedio</p>
              <p className="text-2xl font-bold text-green-700">
                {formatCurrency(filteredIncomes.length > 0 ? totalFiltered / filteredIncomes.length : 0)}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-green-600 font-medium">Mes Actual</p>
              <p className="text-2xl font-bold text-green-700">
                {formatCurrency(getCurrentMonthTotal(filteredIncomes))}
              </p>
            </div>
          </div>

          {/* Tabla */}
          <div className="rounded-md border">
            <div className="grid grid-cols-7 gap-4 p-3 bg-green-100 font-medium text-sm">
              <div>Fecha</div>
              <div>Concepto</div>
              <div>Cliente</div>
              <div className="text-right">Monto</div>
              <div>Moneda</div>
              <div>Tipo</div>
              <div>Estatus</div>
            </div>
            <div className="divide-y">
              {filteredIncomes.length === 0 ? (
                <div className="col-span-7 text-center py-8 text-gray-500">
                  No hay ingresos registrados
                </div>
              ) : (
                filteredIncomes.map((income, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-7 gap-4 p-3 hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      {income.fecha}
                    </div>
                    <div className="font-medium">{income.concepto}</div>
                    <div>{income.cliente}</div>
                    <div className="text-right font-medium text-green-600">
                      {formatCurrency(income.monto)}
                    </div>
                    <div>
                      <Badge variant={income.moneda === 'MXN' ? 'default' : 'secondary'}>
                        {income.moneda}
                      </Badge>
                    </div>
                    <div>{income.tipo}</div>
                    <div>
                      <Badge
                        variant={income.estatus === 'Confirmado' ? 'default' : 'secondary'}
                      >
                        {income.estatus || 'Pendiente'}
                      </Badge>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function getCurrentMonthTotal(incomes: Income[]): number {
  const currentMonth = new Date().toISOString().substring(0, 7) // YYYY-MM
  return incomes
    .filter(income => income.fecha.startsWith(currentMonth))
    .reduce((sum, income) => sum + income.monto, 0)
}
