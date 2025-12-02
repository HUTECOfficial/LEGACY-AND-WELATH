import { supabase } from '@/lib/supabase'

export interface Cobranza {
  id: string
  poliza_id: string
  cliente_id: string
  monto: number
  fecha_vencimiento: string
  estado: 'pendiente' | 'pagado' | 'vencido'
  metodo_pago?: string
  created_at?: string
  updated_at?: string
}

export const cobranzasService = {
  // Obtener todas las cobranzas
  async getAll() {
    const { data, error } = await supabase
      .from('cobranzas')
      .select(`
        *,
        polizas (numero_poliza, nombre_cliente),
        clientes (nombre)
      `)
      .order('fecha_vencimiento', { ascending: true })
    
    if (error) throw error
    return data as any[]
  },

  // Obtener cobranza por ID
  async getById(id: string) {
    const { data, error } = await supabase
      .from('cobranzas')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) throw error
    return data as Cobranza
  },

  // Crear nueva cobranza
  async create(cobranza: Omit<Cobranza, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('cobranzas')
      .insert(cobranza)
      .select()
      .single()
    
    if (error) throw error
    return data as Cobranza
  },

  // Actualizar cobranza
  async update(id: string, cobranza: Partial<Cobranza>) {
    const { data, error } = await supabase
      .from('cobranzas')
      .update(cobranza)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data as Cobranza
  },

  // Eliminar cobranza
  async delete(id: string) {
    const { error } = await supabase
      .from('cobranzas')
      .delete()
      .eq('id', id)
    
    if (error) throw error
  },

  // Obtener estadísticas de cobranzas
  async getStats() {
    const { data, error } = await supabase
      .from('cobranzas')
      .select('estado, monto')
    
    if (error) throw error

    const stats = {
      total: data.length,
      pendientes: data.filter(c => c.estado === 'pendiente').length,
      pagadas: data.filter(c => c.estado === 'pagado').length,
      vencidas: data.filter(c => c.estado === 'vencido').length,
      montoPendiente: data
        .filter(c => c.estado === 'pendiente')
        .reduce((sum, c) => sum + Number(c.monto), 0),
      montoPagado: data
        .filter(c => c.estado === 'pagado')
        .reduce((sum, c) => sum + Number(c.monto), 0),
      montoVencido: data
        .filter(c => c.estado === 'vencido')
        .reduce((sum, c) => sum + Number(c.monto), 0)
    }

    return stats
  }
}
