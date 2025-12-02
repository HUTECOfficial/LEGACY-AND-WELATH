"use client"

import { useState, useEffect } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useSheetsData, useSheetsRealtime } from '@/lib/hooks/useSheetsData'
import { formatCurrency } from '@/lib/utils'
import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  CreditCard, 
  Activity,
  RefreshCw,
  Wifi,
  WifiOff
} from 'lucide-react'

export function FinancialSummary() {
  const { loading, error, data, refreshData } = useSheetsData()
  const { isConnected, lastUpdate, triggerSync } = useSheetsRealtime()
  const [isRefreshing, setIsRefreshing] = useState(false)

  const handleManualSync = async () => {
    setIsRefreshing(true)
    try {
      await triggerSync()
      await refreshData()
    } finally {
      setIsRefreshing(false)
    }
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Resumen Financiero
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
            <Activity className="h-5 w-5" />
            Error al cargar resumen
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-red-600">{error}</p>
        </CardContent>
      </Card>
    )
  }

  if (!data) {
    return null
  }

  const balanceColor = data.balance >= 0 ? 'text-green-600' : 'text-red-600'
  const BalanceIcon = data.balance >= 0 ? TrendingUp : TrendingDown

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Resumen Financiero
          </CardTitle>
          <div className="flex items-center gap-2">
            {/* Indicador de conexión en tiempo real */}
            <div className="flex items-center gap-1">
              {isConnected ? (
                <Wifi className="h-4 w-4 text-green-500" />
              ) : (
                <WifiOff className="h-4 w-4 text-gray-400" />
              )}
              <span className="text-xs text-gray-500">
                {isConnected ? 'Conectado' : 'Desconectado'}
              </span>
            </div>
            
            {/* Botón de sincronización manual */}
            <Button
              variant="outline"
              size="sm"
              onClick={handleManualSync}
              disabled={isRefreshing || loading}
            >
              <RefreshCw className={`h-4 w-4 ${(isRefreshing || loading) ? 'animate-spin' : ''}`} />
            </Button>
          </div>
        </div>
        {lastUpdate && (
          <p className="text-xs text-gray-500">
            Última actualización: {lastUpdate.toLocaleTimeString()}
          </p>
        )}
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Métricas principales */}
          <div className="grid grid-cols-3 gap-4">
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-green-600">Ingresos</p>
                    <p className="text-2xl font-bold text-green-700">
                      {formatCurrency(data.totalIncome)}
                    </p>
                  </div>
                  <TrendingUp className="h-8 w-8 text-green-500" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-red-50 border-red-200">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-red-600">Gastos</p>
                    <p className="text-2xl font-bold text-red-700">
                      {formatCurrency(data.totalExpenses)}
                    </p>
                  </div>
                  <TrendingDown className="h-8 w-8 text-red-500" />
                </div>
              </CardContent>
            </Card>

            <Card className={`${data.balance >= 0 ? 'bg-blue-50 border-blue-200' : 'bg-red-50 border-red-200'}`}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">Balance</p>
                    <p className={`text-2xl font-bold ${balanceColor}`}>
                      {formatCurrency(data.balance)}
                    </p>
                  </div>
                  <BalanceIcon className={`h-8 w-8 ${balanceColor.replace('text', 'text')}`} />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Gráfico de tendencia mensual */}
          {data.incomeByMonth && Object.keys(data.incomeByMonth).length > 0 && (
            <div>
              <h4 className="font-medium mb-3">Tendencia Mensual</h4>
              <div className="space-y-2">
                {Object.entries(data.incomeByMonth)
                  .sort(([a], [b]) => b.localeCompare(a))
                  .slice(0, 6)
                  .map(([month, income]) => (
                    <div key={month} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                      <span className="text-sm">
                        {new Date(month + '-01').toLocaleDateString('es-MX', { 
                          year: 'numeric', 
                          month: 'long' 
                        })}
                      </span>
                      <span className="font-medium text-green-600">
                        {formatCurrency(income)}
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Indicadores de rendimiento */}
          <div className="grid grid-cols-2 gap-4 p-4 bg-gray-50 rounded-lg">
            <div className="text-center">
              <p className="text-sm text-gray-600 font-medium">Margen Neto</p>
              <p className={`text-xl font-bold ${data.totalIncome > 0 ? 'text-green-600' : 'text-gray-600'}`}>
                {data.totalIncome > 0 
                  ? `${((data.balance / data.totalIncome) * 100).toFixed(1)}%`
                  : '0%'
                }
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600 font-medium">Transacciones</p>
              <p className="text-xl font-bold text-gray-700">
                {data.incomes.length + data.expenses.length}
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
