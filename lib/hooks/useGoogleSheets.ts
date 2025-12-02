import { useState, useEffect, useCallback } from 'react'
import { googleSheetsService, SPREADSHEET_IDS } from '@/lib/google-sheets'
import { Income, Expense } from '@/lib/google-sheets'

interface FinancialSummary {
  totalIncome: number
  totalExpenses: number
  balance: number
  incomeByMonth: Record<string, number>
  expensesByCategory: Record<string, number>
  incomes: Income[]
  expenses: Expense[]
}

export function useGoogleSheets() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [data, setData] = useState<FinancialSummary | null>(null)

  const fetchFinancialData = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      
      const summary = await googleSheetsService.getFinancialSummary(
        SPREADSHEET_IDS.INGRESOS,
        SPREADSHEET_IDS.GASTOS
      )
      
      setData(summary)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar datos financieros')
      console.error('Error fetching financial data:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  const refreshData = useCallback(() => {
    fetchFinancialData()
  }, [fetchFinancialData])

  useEffect(() => {
    fetchFinancialData()
  }, [fetchFinancialData])

  return {
    loading,
    error,
    data,
    refreshData
  }
}

// Hook para sincronización en tiempo real
export function useGoogleSheetsRealtime() {
  const [isConnected, setIsConnected] = useState(false)
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null)

  // Simular webhook para sincronización en tiempo real
  // En producción, esto se conectaría a Google Sheets webhooks
  useEffect(() => {
    const setupWebhook = () => {
      // Escuchar cambios en las hojas
      const eventSource = new EventSource('/api/sheets-webhook')
      
      eventSource.onmessage = (event) => {
        const data = JSON.parse(event.data)
        if (data.type === 'sheet_updated') {
          setLastUpdate(new Date())
          // Trigger re-fetch en todos los componentes que usan useGoogleSheets
          window.dispatchEvent(new CustomEvent('sheets-updated', {
            detail: { spreadsheetId: data.spreadsheetId }
          }))
        }
      }

      eventSource.onerror = () => {
        setIsConnected(false)
        eventSource.close()
      }

      eventSource.onopen = () => {
        setIsConnected(true)
      }

      return () => {
        eventSource.close()
      }
    }

    const cleanup = setupWebhook()
    return cleanup
  }, [])

  // Función para actualizar datos manualmente
  const triggerSync = useCallback(async (spreadsheetId: string) => {
    try {
      const response = await fetch('/api/sync-sheets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ spreadsheetId })
      })
      
      if (response.ok) {
        setLastUpdate(new Date())
        return true
      }
      return false
    } catch (error) {
      console.error('Error triggering sync:', error)
      return false
    }
  }, [])

  return {
    isConnected,
    lastUpdate,
    triggerSync
  }
}
