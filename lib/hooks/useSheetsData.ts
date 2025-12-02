import { useState, useEffect, useCallback } from 'react'

// IDs de los spreadsheets del usuario
const SPREADSHEET_IDS = {
  INGRESOS: '1Njy4BcEoYU4BHG78PglPpgBWWaMRrqiku98u1T5aJnY',
  GASTOS: '1Xs1lTFbiwUAblGo0ZmcWxvAJq0fP0IK2IkDu04T7pwQ'
}

interface Income {
  fecha: string
  concepto: string
  cliente: string
  monto: number
  moneda: string
  tipo: string
  estatus: string
}

interface Expense {
  fecha: string
  categoria: string
  descripcion: string
  monto: number
  moneda: string
  proveedor: string
  estatus: string
}

interface FinancialSummary {
  totalIncome: number
  totalExpenses: number
  balance: number
  incomeByMonth: Record<string, number>
  expensesByCategory: Record<string, number>
  incomes: Income[]
  expenses: Expense[]
}

// Parser simple de CSV
function parseCSV(csvText: string): string[][] {
  const lines = csvText.split('\n')
  const result: string[][] = []
  
  for (const line of lines) {
    if (!line.trim()) continue
    
    const row: string[] = []
    let current = ''
    let inQuotes = false
    
    for (let i = 0; i < line.length; i++) {
      const char = line[i]
      
      if (char === '"') {
        if (inQuotes && line[i + 1] === '"') {
          current += '"'
          i++
        } else {
          inQuotes = !inQuotes
        }
      } else if (char === ',' && !inQuotes) {
        row.push(current.trim())
        current = ''
      } else {
        current += char
      }
    }
    row.push(current.trim())
    result.push(row)
  }
  
  return result
}

// Parsear número con formato mexicano
function parseNumber(value: string): number {
  if (!value) return 0
  const cleaned = value.replace(/[$€\s]/g, '')
  const normalized = cleaned.replace(/,/g, '')
  const num = parseFloat(normalized)
  return isNaN(num) ? 0 : num
}

// Función para obtener datos de Google Sheets usando la URL pública de CSV
async function fetchSheetData(spreadsheetId: string, sheetName: string): Promise<string[][]> {
  const url = `https://docs.google.com/spreadsheets/d/${spreadsheetId}/gviz/tq?tqx=out:csv&sheet=${encodeURIComponent(sheetName)}`
  
  try {
    const response = await fetch(url)
    
    if (!response.ok) {
      console.error(`Error fetching sheet ${sheetName}:`, response.status)
      return []
    }
    
    const csvText = await response.text()
    return parseCSV(csvText)
  } catch (error) {
    console.error(`Error fetching sheet ${sheetName}:`, error)
    return []
  }
}

// Procesar datos de ingresos
// Estructura: A=Tipo de ingreso, B=Fuente, C=Importe, D=Día, E=Mes, F=Año, G=Concepto
function processIncomes(rows: string[][]): Income[] {
  if (rows.length <= 1) return []
  
  return rows.slice(1).map(row => {
    const dia = row[3] || ''
    const mes = row[4] || ''
    const anio = row[5] || ''
    const fecha = dia && mes && anio ? `${dia}/${mes}/${anio}` : ''
    
    return {
      fecha,
      concepto: row[6] || '', // Concepto en columna G
      cliente: row[1] || '', // Fuente en columna B
      monto: parseNumber(row[2]), // Importe en columna C
      moneda: 'MXN',
      tipo: row[0] || '', // Tipo de ingreso en columna A
      estatus: 'Confirmado'
    }
  }).filter(income => income.monto > 0)
}

// Procesar datos de gastos
// Estructura: A=Tipo de gasto, B=Importe, C=Día, D=Mes, E=Año, F=Proveedor
function processExpenses(rows: string[][]): Expense[] {
  if (rows.length <= 1) return []
  
  return rows.slice(1).map(row => {
    const dia = row[2] || ''
    const mes = row[3] || ''
    const anio = row[4] || ''
    const fecha = dia && mes && anio ? `${dia}/${mes}/${anio}` : ''
    
    return {
      fecha,
      categoria: '', // No hay categoría en la hoja
      descripcion: row[0] || '', // Tipo de gasto en columna A
      monto: parseNumber(row[1]), // Importe en columna B
      moneda: 'MXN',
      proveedor: row[5] || '', // Proveedor en columna F
      estatus: 'Pagado'
    }
  }).filter(expense => expense.monto > 0)
}

// Agrupar ingresos por mes
function groupByMonth(incomes: Income[]): Record<string, number> {
  return incomes.reduce((acc, income) => {
    let month = 'Sin fecha'
    if (income.fecha) {
      const parts = income.fecha.split(/[/-]/)
      if (parts.length >= 2) {
        const year = parts[2]?.length === 4 ? parts[2] : parts[0]
        const monthNum = parts[2]?.length === 4 ? parts[1] : parts[1]
        month = `${year}-${monthNum?.padStart(2, '0')}`
      }
    }
    
    if (!acc[month]) acc[month] = 0
    acc[month] += income.monto
    return acc
  }, {} as Record<string, number>)
}

// Agrupar gastos por categoría
function groupByCategory(expenses: Expense[]): Record<string, number> {
  return expenses.reduce((acc, expense) => {
    const category = expense.categoria || 'Sin categoría'
    if (!acc[category]) acc[category] = 0
    acc[category] += expense.monto
    return acc
  }, {} as Record<string, number>)
}

export function useSheetsData() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [data, setData] = useState<FinancialSummary | null>(null)

  const fetchFinancialData = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      
      // Nombres de hojas a intentar (Hoja 1 es el nombre por defecto en español)
      const sheetNames = {
        ingresos: ['Hoja 1', 'Hoja1', 'INGRESOS', 'Ingresos', 'Sheet1'],
        gastos: ['Hoja 1', 'Hoja1', 'GASTOS', 'Gastos', 'GASTOS MENSUALES', 'Sheet1']
      }
      
      let incomesData: string[][] = []
      let expensesData: string[][] = []
      
      // Intentar diferentes nombres de hojas para ingresos
      for (const sheetName of sheetNames.ingresos) {
        incomesData = await fetchSheetData(SPREADSHEET_IDS.INGRESOS, sheetName)
        if (incomesData.length > 0) break
      }
      
      // Intentar diferentes nombres de hojas para gastos
      for (const sheetName of sheetNames.gastos) {
        expensesData = await fetchSheetData(SPREADSHEET_IDS.GASTOS, sheetName)
        if (expensesData.length > 0) break
      }
      
      const incomes = processIncomes(incomesData)
      const expenses = processExpenses(expensesData)
      
      const totalIncome = incomes.reduce((sum, i) => sum + i.monto, 0)
      const totalExpenses = expenses.reduce((sum, e) => sum + e.monto, 0)
      
      setData({
        totalIncome,
        totalExpenses,
        balance: totalIncome - totalExpenses,
        incomeByMonth: groupByMonth(incomes),
        expensesByCategory: groupByCategory(expenses),
        incomes,
        expenses
      })
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al cargar datos financieros'
      setError(errorMessage)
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

// Hook para sincronización (simulado por ahora)
export function useSheetsRealtime() {
  const [isConnected, setIsConnected] = useState(false)
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null)

  // Simular conexión
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsConnected(true)
      setLastUpdate(new Date())
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  const triggerSync = useCallback(async () => {
    try {
      // Simular sincronización
      await new Promise(resolve => setTimeout(resolve, 1000))
      setLastUpdate(new Date())
      return true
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
