import { supabase } from '@/lib/supabase'
import type { Cliente } from '@/lib/mock-data'

export const clientesService = {
  // Obtener todos los clientes
  async getAll() {
    const { data, error } = await supabase
      .from('clientes')
      .select('*')
      .order('fecha_registro', { ascending: false })
    
    if (error) throw error
    return data as Cliente[]
  },

  // Obtener cliente por ID
  async getById(id: string) {
    const { data, error } = await supabase
      .from('clientes')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) throw error
    return data as Cliente
  },

  // Crear nuevo cliente
  async create(cliente: Omit<Cliente, 'id'>) {
    const { data, error } = await supabase
      .from('clientes')
      .insert({
        nombre: cliente.nombre,
        email: cliente.email,
        telefono: cliente.telefono,
        empresa: cliente.empresa,
        estado: cliente.estado,
        fecha_registro: cliente.fechaRegistro
      })
      .select()
      .single()
    
    if (error) throw error
    return data as Cliente
  },

  // Actualizar cliente
  async update(id: string, cliente: Partial<Cliente>) {
    const { data, error } = await supabase
      .from('clientes')
      .update({
        nombre: cliente.nombre,
        email: cliente.email,
        telefono: cliente.telefono,
        empresa: cliente.empresa,
        estado: cliente.estado
      })
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    return data as Cliente
  },

  // Eliminar cliente
  async delete(id: string) {
    const { error } = await supabase
      .from('clientes')
      .delete()
      .eq('id', id)
    
    if (error) throw error
  },

  // Obtener estadísticas de clientes
  async getStats() {
    const { data, error } = await supabase
      .from('clientes')
      .select('estado')
    
    if (error) throw error

    const stats = {
      total: data.length,
      activos: data.filter(c => c.estado === 'activo').length,
      inactivos: data.filter(c => c.estado === 'inactivo').length,
      prospectos: data.filter(c => c.estado === 'prospecto').length
    }

    return stats
  }
}
