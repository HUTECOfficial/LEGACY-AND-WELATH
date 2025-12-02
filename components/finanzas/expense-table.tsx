"use client"

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useSheetsData } from '@/lib/hooks/useSheetsData'
import { Expense } from '@/lib/types/finanzas'
import { formatCurrency } from '@/lib/utils'
import { RefreshCw, TrendingDown, Calendar, CreditCard } from 'lucide-react'

export function ExpenseTable() {
  const { loading, error, data, refreshData } = useSheetsData()
  const [selectedCategory, setSelectedCategory] = useState<string>('todas')

  const expenses = data?.expenses || []
  const categories = Array.from(new Set(expenses.map(e => e.categoria).filter(Boolean)))

  const filteredExpenses = selectedCategory === 'todas' 
    ? expenses 
    : expenses.filter(expense => expense.categoria === selectedCategory)

  const totalFiltered = filteredExpenses.reduce((sum, expense) => sum + expense.monto, 0)

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-5 w-5" />
            Gastos Mensuales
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
            <CreditCard className="h-5 w-5" />
            Error al cargar gastos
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
            <CreditCard className="h-5 w-5 text-red-600" />
            Gastos Mensuales
            <Badge variant="secondary" className="ml-2">
              {filteredExpenses.length} registros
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
        <div className="flex gap-2 mt-4 flex-wrap">
          <Button
            variant={selectedCategory === 'todas' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedCategory('todas')}
          >
            Todas
          </Button>
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              size="sm"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Button>
          ))}
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {/* Resumen */}
          <div className="grid grid-cols-3 gap-4 p-4 bg-red-50 rounded-lg">
            <div className="text-center">
              <p className="text-sm text-red-600 font-medium">Total Gastos</p>
              <p className="text-2xl font-bold text-red-700">
                {formatCurrency(totalFiltered)}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-red-600 font-medium">Promedio</p>
              <p className="text-2xl font-bold text-red-700">
                {formatCurrency(filteredExpenses.length > 0 ? totalFiltered / filteredExpenses.length : 0)}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-red-600 font-medium">Mes Actual</p>
              <p className="text-2xl font-bold text-red-700">
                {formatCurrency(getCurrentMonthTotal(filteredExpenses))}
              </p>
            </div>
          </div>

          {/* Gráfico por categoría */}
          {data?.expensesByCategory && Object.keys(data.expensesByCategory).length > 0 && (
            <div className="p-4 bg-gray-50 rounded-lg">
              <h4 className="font-medium mb-3">Gastos por Categoría</h4>
              <div className="space-y-2">
                {Object.entries(data.expensesByCategory)
                  .sort(([, a], [, b]) => b - a)
                  .slice(0, 5)
                  .map(([category, amount]) => (
                    <div key={category} className="flex justify-between items-center">
                      <span className="text-sm">{category}</span>
                      <span className="font-medium text-red-600">
                        {formatCurrency(amount)}
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Tabla */}
          <div className="rounded-md border">
            <div className="grid grid-cols-7 gap-4 p-3 bg-red-100 font-medium text-sm">
              <div>Fecha</div>
              <div>Categoría</div>
              <div>Descripción</div>
              <div className="text-right">Monto</div>
              <div>Moneda</div>
              <div>Proveedor</div>
              <div>Estatus</div>
            </div>
            <div className="divide-y">
              {filteredExpenses.length === 0 ? (
                <div className="col-span-7 text-center py-8 text-gray-500">
                  No hay gastos registrados
                </div>
              ) : (
                filteredExpenses.map((expense, index) => (
                  <div
                    key={index}
                    className="grid grid-cols-7 gap-4 p-3 hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      {expense.fecha}
                    </div>
                    <div>
                      <Badge variant="outline">{expense.categoria}</Badge>
                    </div>
                    <div className="font-medium">{expense.descripcion}</div>
                    <div className="text-right font-medium text-red-600">
                      {formatCurrency(expense.monto)}
                    </div>
                    <div>
                      <Badge variant={expense.moneda === 'MXN' ? 'default' : 'secondary'}>
                        {expense.moneda}
                      </Badge>
                    </div>
                    <div>{expense.proveedor}</div>
                    <div>
                      <Badge
                        variant={expense.estatus === 'Pagado' ? 'default' : 'secondary'}
                      >
                        {expense.estatus || 'Pendiente'}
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

function getCurrentMonthTotal(expenses: Expense[]): number {
  const currentMonth = new Date().toISOString().substring(0, 7) // YYYY-MM
  return expenses
    .filter(expense => expense.fecha.startsWith(currentMonth))
    .reduce((sum, expense) => sum + expense.monto, 0)
}
