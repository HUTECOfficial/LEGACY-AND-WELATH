import { google } from 'googleapis'
import { JWT } from 'google-auth-library'

export interface SheetData {
  spreadsheetId: string
  range: string
  values: any[][]
}

export interface Income {
  fecha: string
  concepto: string
  cliente: string
  monto: number
  moneda: string
  tipo: string
  estatus: string
}

export interface Expense {
  fecha: string
  categoria: string
  descripcion: string
  monto: number
  moneda: string
  proveedor: string
  estatus: string
}

export class GoogleSheetsService {
  private auth: JWT
  private sheets: any

  constructor() {
    // Configurar autenticación con las credenciales del servicio
    const credentials = {
      client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL!,
      private_key: process.env.GOOGLE_PRIVATE_KEY!.replace(/\\n/g, '\n'),
      project_id: process.env.GOOGLE_PROJECT_ID!,
    }

    this.auth = new JWT({
      email: credentials.client_email,
      key: credentials.private_key,
      scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
    })

    this.sheets = google.sheets({ version: 'v4', auth: this.auth })
  }

  // Obtener datos de la hoja de ingresos
  async getIncomeData(spreadsheetId: string): Promise<Income[]> {
    try {
      const response = await this.sheets.spreadsheets.values.get({
        spreadsheetId,
        range: 'INGRESOS!A:G', // Ajustar según la estructura real
      })

      const rows = response.data.values
      if (!rows || rows.length === 0) {
        return []
      }

      // Omitir encabezados y convertir a objetos
      return rows.slice(1).map((row: any[]) => ({
        fecha: row[0] || '',
        concepto: row[1] || '',
        cliente: row[2] || '',
        monto: parseFloat(row[3]) || 0,
        moneda: row[4] || 'MXN',
        tipo: row[5] || '',
        estatus: row[6] || '',
      }))
    } catch (error) {
      console.error('Error fetching income data:', error)
      throw error
    }
  }

  // Obtener datos de la hoja de gastos mensuales
  async getExpenseData(spreadsheetId: string): Promise<Expense[]> {
    try {
      const response = await this.sheets.spreadsheets.values.get({
        spreadsheetId,
        range: 'GASTOS!A:G', // Ajustar según la estructura real
      })

      const rows = response.data.values
      if (!rows || rows.length === 0) {
        return []
      }

      // Omitir encabezados y convertir a objetos
      return rows.slice(1).map((row: any[]) => ({
        fecha: row[0] || '',
        categoria: row[1] || '',
        descripcion: row[2] || '',
        monto: parseFloat(row[3]) || 0,
        moneda: row[4] || 'MXN',
        proveedor: row[5] || '',
        estatus: row[6] || '',
      }))
    } catch (error) {
      console.error('Error fetching expense data:', error)
      throw error
    }
  }

  // Obtener resumen financiero
  async getFinancialSummary(incomeSpreadsheetId: string, expenseSpreadsheetId: string) {
    try {
      const [incomes, expenses] = await Promise.all([
        this.getIncomeData(incomeSpreadsheetId),
        this.getExpenseData(expenseSpreadsheetId)
      ])

      const totalIncome = incomes.reduce((sum, income) => sum + income.monto, 0)
      const totalExpenses = expenses.reduce((sum, expense) => sum + expense.monto, 0)
      const balance = totalIncome - totalExpenses

      // Agrupar por categoría/mes
      const incomeByMonth = this.groupByMonth(incomes)
      const expensesByCategory = this.groupByCategory(expenses)

      return {
        totalIncome,
        totalExpenses,
        balance,
        incomeByMonth,
        expensesByCategory,
        incomes,
        expenses
      }
    } catch (error) {
      console.error('Error fetching financial summary:', error)
      throw error
    }
  }

  private groupByMonth(incomes: Income[]) {
    return incomes.reduce((acc: any, income) => {
      const month = income.fecha.substring(0, 7) // YYYY-MM
      if (!acc[month]) {
        acc[month] = 0
      }
      acc[month] += income.monto
      return acc
    }, {})
  }

  private groupByCategory(expenses: Expense[]) {
    return expenses.reduce((acc: any, expense) => {
      if (!acc[expense.categoria]) {
        acc[expense.categoria] = 0
      }
      acc[expense.categoria] += expense.monto
      return acc
    }, {})
  }
}

// Instancia singleton
export const googleSheetsService = new GoogleSheetsService()

// IDs de los spreadsheets (del usuario)
export const SPREADSHEET_IDS = {
  INGRESOS: process.env.NEXT_PUBLIC_INGRESOS_SHEET_ID || '1oJJyIkpXVCJf.eyJpc&WW',
  GASTOS: process.env.NEXT_PUBLIC_GASTOS_SHEET_ID || '1Xs1lTFbiJf.eyJpc&'
}
