import { supabase } from '@/lib/supabase'
import type { Cita } from '@/lib/mock-data'

// Re-exportar la interfaz Cita
export type { Cita } from '@/lib/mock-data'

export const citasService = {
  // Obtener todas las citas
  async getAll() {
    const { data, error } = await supabase
      .from('citas')
      .select(`
        *,
        clientes (nombre),
        prospectos (nombre)
      `)
      .order('fecha', { ascending: true })
    
    if (error) throw error
    
    return data.map((c: any) => ({
      id: c.id,
      titulo: c.titulo,
      clienteId: c.cliente_id,
      prospectoId: c.prospecto_id,
      fecha: c.fecha,
      hora: c.hora,
      tipo: c.tipo,
      estado: c.estado,
      notas: c.notas,
      clienteNombre: c.clientes?.nombre,
      prospectoNombre: c.prospectos?.nombre
    })) as Cita[]
  },

  // Obtener cita por ID
  async getById(id: string) {
    const { data, error } = await supabase
      .from('citas')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) throw error
    
    return {
      id: data.id,
      titulo: data.titulo,
      clienteId: data.cliente_id,
      prospectoId: data.prospecto_id,
      fecha: data.fecha,
      hora: data.hora,
      tipo: data.tipo,
      estado: data.estado,
      notas: data.notas
    } as Cita
  },

  // Crear nueva cita
  async create(cita: Omit<Cita, 'id'>) {
    const { data, error } = await supabase
      .from('citas')
      .insert({
        titulo: cita.titulo,
        cliente_id: cita.clienteId,
        prospecto_id: cita.prospectoId,
        fecha: cita.fecha,
        hora: cita.hora,
        tipo: cita.tipo,
        estado: cita.estado,
        notas: cita.notas
      })
      .select()
      .single()
    
    if (error) throw error
    
    return {
      id: data.id,
      titulo: data.titulo,
      clienteId: data.cliente_id,
      prospectoId: data.prospecto_id,
      fecha: data.fecha,
      hora: data.hora,
      tipo: data.tipo,
      estado: data.estado,
      notas: data.notas
    } as Cita
  },

  // Actualizar cita
  async update(id: string, cita: Partial<Cita>) {
    const updateData: any = {}
    
    if (cita.titulo) updateData.titulo = cita.titulo
    if (cita.clienteId !== undefined) updateData.cliente_id = cita.clienteId
    if (cita.prospectoId !== undefined) updateData.prospecto_id = cita.prospectoId
    if (cita.fecha) updateData.fecha = cita.fecha
    if (cita.hora) updateData.hora = cita.hora
    if (cita.tipo) updateData.tipo = cita.tipo
    if (cita.estado) updateData.estado = cita.estado
    if (cita.notas !== undefined) updateData.notas = cita.notas

    const { data, error } = await supabase
      .from('citas')
      .update(updateData)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    
    return {
      id: data.id,
      titulo: data.titulo,
      clienteId: data.cliente_id,
      prospectoId: data.prospecto_id,
      fecha: data.fecha,
      hora: data.hora,
      tipo: data.tipo,
      estado: data.estado,
      notas: data.notas
    } as Cita
  },

  // Eliminar cita
  async delete(id: string) {
    const { error } = await supabase
      .from('citas')
      .delete()
      .eq('id', id)
    
    if (error) throw error
  },

  // Obtener estadísticas de citas
  async getStats() {
    const { data, error } = await supabase
      .from('citas')
      .select('estado, tipo')
    
    if (error) throw error

    const stats = {
      total: data.length,
      pendientes: data.filter(c => c.estado === 'pendiente').length,
      completadas: data.filter(c => c.estado === 'completada').length,
      canceladas: data.filter(c => c.estado === 'cancelada').length,
      porTipo: {
        reunion: data.filter(c => c.tipo === 'reunion').length,
        llamada: data.filter(c => c.tipo === 'llamada').length,
        seguimiento: data.filter(c => c.tipo === 'seguimiento').length,
        renovacion: data.filter(c => c.tipo === 'renovacion').length
      }
    }

    return stats
  }
}
