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

export interface FinancialSummary {
  totalIncome: number
  totalExpenses: number
  balance: number
  incomeByMonth: Record<string, number>
  expensesByCategory: Record<string, number>
  incomes: Income[]
  expenses: Expense[]
}
