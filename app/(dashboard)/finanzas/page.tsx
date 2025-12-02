"use client"

import { useState, useEffect } from 'react'
import { FinancialSummary } from '@/components/finanzas/financial-summary'
import { IncomeTable } from '@/components/finanzas/income-table'
import { ExpenseTable } from '@/components/finanzas/expense-table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { useSheetsData, useSheetsRealtime } from '@/lib/hooks/useSheetsData'
import { 
  DollarSign, 
  CreditCard, 
  TrendingUp, 
  FileSpreadsheet,
  RefreshCw,
  Settings,
  AlertCircle
} from 'lucide-react'

export default function FinanzasPage() {
  const { loading, error, data, refreshData } = useSheetsData()
  const { isConnected, lastUpdate } = useSheetsRealtime()
  const [activeTab, setActiveTab] = useState('resumen')

  // Escuchar actualizaciones en tiempo real
  useEffect(() => {
    const handleSheetsUpdate = () => {
      refreshData()
    }

    window.addEventListener('sheets-updated', handleSheetsUpdate)
    return () => {
      window.removeEventListener('sheets-updated', handleSheetsUpdate)
    }
  }, [refreshData])

  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Finanzas</h2>
          <p className="text-muted-foreground">
            Gestión financiera sincronizada con Google Sheets
          </p>
        </div>
        <div className="flex items-center space-x-2">
          {/* Indicador de estado de sincronización */}
          <div className="flex items-center space-x-2 px-3 py-1 bg-gray-50 rounded-lg">
            <div className="flex items-center space-x-1">
              {isConnected ? (
                <FileSpreadsheet className="h-4 w-4 text-green-500" />
              ) : (
                <AlertCircle className="h-4 w-4 text-yellow-500" />
              )}
              <span className="text-sm">
                {isConnected ? 'Sincronizado' : 'Desconectado'}
              </span>
            </div>
            {lastUpdate && (
              <span className="text-xs text-gray-500">
                {lastUpdate.toLocaleTimeString()}
              </span>
            )}
          </div>
          
          <Button variant="outline" size="sm" onClick={refreshData} disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
            Actualizar
          </Button>
        </div>
      </div>

      {error && (
        <Card className="border-red-200 bg-red-50">
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <AlertCircle className="h-5 w-5 text-red-500" />
              <div>
                <p className="font-medium text-red-800">Error de sincronización</p>
                <p className="text-sm text-red-600">{error}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-4">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="resumen" className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            Resumen
          </TabsTrigger>
          <TabsTrigger value="ingresos" className="flex items-center gap-2">
            <DollarSign className="h-4 w-4" />
            Ingresos
          </TabsTrigger>
          <TabsTrigger value="gastos" className="flex items-center gap-2">
            <CreditCard className="h-4 w-4" />
            Gastos
          </TabsTrigger>
          <TabsTrigger value="configuracion" className="flex items-center gap-2">
            <Settings className="h-4 w-4" />
            Configuración
          </TabsTrigger>
        </TabsList>

        <TabsContent value="resumen" className="space-y-4">
          <FinancialSummary />
        </TabsContent>

        <TabsContent value="ingresos" className="space-y-4">
          <IncomeTable />
        </TabsContent>

        <TabsContent value="gastos" className="space-y-4">
          <ExpenseTable />
        </TabsContent>

        <TabsContent value="configuracion" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings className="h-5 w-5" />
                Configuración de Google Sheets
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-medium mb-2">Hojas de cálculo configuradas</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                    <span className="font-medium">INGRESOS</span>
                    <span className="text-green-600">Conectado</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                    <span className="font-medium">GASTOS MENSUALES</span>
                    <span className="text-green-600">Conectado</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Estado de sincronización</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                    <span>Conexión activa</span>
                    <span className={isConnected ? 'text-green-600' : 'text-red-600'}>
                      {isConnected ? 'Sí' : 'No'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                    <span>Última sincronización</span>
                    <span className="text-gray-600">
                      {lastUpdate ? lastUpdate.toLocaleString() : 'Nunca'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                    <span>Total registros</span>
                    <span className="text-gray-600">
                      {data ? data.incomes.length + data.expenses.length : 0}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium mb-2">Información técnica</h4>
                <div className="p-3 bg-blue-50 rounded text-sm text-blue-800">
                  <p className="mb-2">
                    <strong>API utilizada:</strong> Google Sheets API v4
                  </p>
                  <p className="mb-2">
                    <strong>Método de sincronización:</strong> Webhooks + Pull automático
                  </p>
                  <p>
                    <strong>Frecuencia de actualización:</strong> Tiempo real (eventos) + cada 5 minutos (fallback)
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
