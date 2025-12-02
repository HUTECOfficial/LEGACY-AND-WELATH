import { supabase } from '@/lib/supabase'
import type { Poliza } from '@/lib/mock-data'

export const polizasService = {
  // Obtener todas las pólizas
  async getAll() {
    const { data, error } = await supabase
      .from('polizas')
      .select('*')
      .order('inicio_vigencia', { ascending: false })
    
    if (error) throw error
    
    // Mapear nombres de campos de snake_case a camelCase
    return data.map(p => ({
      id: p.id,
      numeroPoliza: p.numero_poliza,
      inicioVigencia: p.inicio_vigencia,
      nombreCliente: p.nombre_cliente,
      necesidadAtendida: p.necesidad_atendida,
      nombrePlan: p.nombre_plan,
      moneda: p.moneda,
      formaPago: p.forma_pago,
      medioPago: p.medio_pago,
      fechaPagoCobro: p.fecha_pago_cobro,
      alternativasInversion: p.alternativas_inversion,
      observaciones: p.observaciones,
      clienteId: p.cliente_id,
      estado: p.estado
    })) as Poliza[]
  },

  // Obtener póliza por ID
  async getById(id: string) {
    const { data, error } = await supabase
      .from('polizas')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) throw error
    
    return {
      id: data.id,
      numeroPoliza: data.numero_poliza,
      inicioVigencia: data.inicio_vigencia,
      nombreCliente: data.nombre_cliente,
      necesidadAtendida: data.necesidad_atendida,
      nombrePlan: data.nombre_plan,
      moneda: data.moneda,
      formaPago: data.forma_pago,
      medioPago: data.medio_pago,
      fechaPagoCobro: data.fecha_pago_cobro,
      alternativasInversion: data.alternativas_inversion,
      observaciones: data.observaciones,
      clienteId: data.cliente_id,
      estado: data.estado
    } as Poliza
  },

  // Crear nueva póliza
  async create(poliza: Omit<Poliza, 'id'>) {
    const { data, error } = await supabase
      .from('polizas')
      .insert({
        numero_poliza: poliza.numeroPoliza,
        inicio_vigencia: poliza.inicioVigencia,
        nombre_cliente: poliza.nombreCliente,
        necesidad_atendida: poliza.necesidadAtendida,
        nombre_plan: poliza.nombrePlan,
        moneda: poliza.moneda,
        forma_pago: poliza.formaPago,
        medio_pago: poliza.medioPago,
        fecha_pago_cobro: poliza.fechaPagoCobro,
        alternativas_inversion: poliza.alternativasInversion,
        observaciones: poliza.observaciones,
        cliente_id: poliza.clienteId,
        estado: poliza.estado
      })
      .select()
      .single()
    
    if (error) throw error
    
    return {
      id: data.id,
      numeroPoliza: data.numero_poliza,
      inicioVigencia: data.inicio_vigencia,
      nombreCliente: data.nombre_cliente,
      necesidadAtendida: data.necesidad_atendida,
      nombrePlan: data.nombre_plan,
      moneda: data.moneda,
      formaPago: data.forma_pago,
      medioPago: data.medio_pago,
      fechaPagoCobro: data.fecha_pago_cobro,
      alternativasInversion: data.alternativas_inversion,
      observaciones: data.observaciones,
      clienteId: data.cliente_id,
      estado: data.estado
    } as Poliza
  },

  // Actualizar póliza
  async update(id: string, poliza: Partial<Poliza>) {
    const updateData: any = {}
    
    if (poliza.numeroPoliza) updateData.numero_poliza = poliza.numeroPoliza
    if (poliza.inicioVigencia) updateData.inicio_vigencia = poliza.inicioVigencia
    if (poliza.nombreCliente) updateData.nombre_cliente = poliza.nombreCliente
    if (poliza.necesidadAtendida) updateData.necesidad_atendida = poliza.necesidadAtendida
    if (poliza.nombrePlan) updateData.nombre_plan = poliza.nombrePlan
    if (poliza.moneda) updateData.moneda = poliza.moneda
    if (poliza.formaPago) updateData.forma_pago = poliza.formaPago
    if (poliza.medioPago) updateData.medio_pago = poliza.medioPago
    if (poliza.fechaPagoCobro) updateData.fecha_pago_cobro = poliza.fechaPagoCobro
    if (poliza.alternativasInversion) updateData.alternativas_inversion = poliza.alternativasInversion
    if (poliza.observaciones) updateData.observaciones = poliza.observaciones
    if (poliza.estado) updateData.estado = poliza.estado

    const { data, error } = await supabase
      .from('polizas')
      .update(updateData)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    
    return {
      id: data.id,
      numeroPoliza: data.numero_poliza,
      inicioVigencia: data.inicio_vigencia,
      nombreCliente: data.nombre_cliente,
      necesidadAtendida: data.necesidad_atendida,
      nombrePlan: data.nombre_plan,
      moneda: data.moneda,
      formaPago: data.forma_pago,
      medioPago: data.medio_pago,
      fechaPagoCobro: data.fecha_pago_cobro,
      alternativasInversion: data.alternativas_inversion,
      observaciones: data.observaciones,
      clienteId: data.cliente_id,
      estado: data.estado
    } as Poliza
  },

  // Eliminar póliza
  async delete(id: string) {
    const { error } = await supabase
      .from('polizas')
      .delete()
      .eq('id', id)
    
    if (error) throw error
  },

  // Obtener estadísticas de pólizas
  async getStats() {
    const { data, error } = await supabase
      .from('polizas')
      .select('estado, moneda')
    
    if (error) throw error

    const stats = {
      total: data.length,
      vigentes: data.filter(p => p.estado === 'vigente').length,
      vencidas: data.filter(p => p.estado === 'vencida').length,
      canceladas: data.filter(p => p.estado === 'cancelada').length,
      porMoneda: {
        MXN: data.filter(p => p.moneda === 'MXN').length,
        USD: data.filter(p => p.moneda === 'USD').length,
        EUR: data.filter(p => p.moneda === 'EUR').length
      }
    }

    return stats
  },

  // Obtener pólizas por cliente
  async getByClienteId(clienteId: string) {
    const { data, error } = await supabase
      .from('polizas')
      .select('*')
      .eq('cliente_id', clienteId)
      .order('inicio_vigencia', { ascending: false })
    
    if (error) throw error
    
    return data.map(p => ({
      id: p.id,
      numeroPoliza: p.numero_poliza,
      inicioVigencia: p.inicio_vigencia,
      nombreCliente: p.nombre_cliente,
      necesidadAtendida: p.necesidad_atendida,
      nombrePlan: p.nombre_plan,
      moneda: p.moneda,
      formaPago: p.forma_pago,
      medioPago: p.medio_pago,
      fechaPagoCobro: p.fecha_pago_cobro,
      alternativasInversion: p.alternativas_inversion,
      observaciones: p.observaciones,
      clienteId: p.cliente_id,
      estado: p.estado
    })) as Poliza[]
  }
}
