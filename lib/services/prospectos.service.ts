import { supabase } from '@/lib/supabase'
import type { Prospecto } from '@/lib/mock-data'

export const prospectosService = {
  // Obtener todos los prospectos
  async getAll() {
    const { data, error } = await supabase
      .from('prospectos')
      .select('*')
      .order('primer_contacto', { ascending: false })
    
    if (error) throw error
    
    return data.map(p => ({
      id: p.id,
      nombre: p.nombre,
      estatus: p.estatus,
      primerContacto: p.primer_contacto,
      citaInicial: p.cita_inicial,
      temasInteres: p.temas_interes,
      citaCierre: p.cita_cierre,
      fuenteReferencia: p.fuente_referencia,
      resultado: p.resultado,
      companiaElegida: p.compania_elegida,
      observaciones: p.observaciones,
      email: p.email,
      telefono: p.telefono,
      empresa: p.empresa
    })) as Prospecto[]
  },

  // Obtener prospecto por ID
  async getById(id: string) {
    const { data, error } = await supabase
      .from('prospectos')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) throw error
    
    return {
      id: data.id,
      nombre: data.nombre,
      estatus: data.estatus,
      primerContacto: data.primer_contacto,
      citaInicial: data.cita_inicial,
      temasInteres: data.temas_interes,
      citaCierre: data.cita_cierre,
      fuenteReferencia: data.fuente_referencia,
      resultado: data.resultado,
      companiaElegida: data.compania_elegida,
      observaciones: data.observaciones,
      email: data.email,
      telefono: data.telefono,
      empresa: data.empresa
    } as Prospecto
  },

  // Crear nuevo prospecto
  async create(prospecto: Omit<Prospecto, 'id'>) {
    const { data, error } = await supabase
      .from('prospectos')
      .insert({
        nombre: prospecto.nombre,
        estatus: prospecto.estatus,
        primer_contacto: prospecto.primerContacto,
        cita_inicial: prospecto.citaInicial,
        temas_interes: prospecto.temasInteres,
        cita_cierre: prospecto.citaCierre,
        fuente_referencia: prospecto.fuenteReferencia,
        resultado: prospecto.resultado,
        compania_elegida: prospecto.companiaElegida,
        observaciones: prospecto.observaciones,
        email: prospecto.email,
        telefono: prospecto.telefono,
        empresa: prospecto.empresa
      })
      .select()
      .single()
    
    if (error) throw error
    
    return {
      id: data.id,
      nombre: data.nombre,
      estatus: data.estatus,
      primerContacto: data.primer_contacto,
      citaInicial: data.cita_inicial,
      temasInteres: data.temas_interes,
      citaCierre: data.cita_cierre,
      fuenteReferencia: data.fuente_referencia,
      resultado: data.resultado,
      companiaElegida: data.compania_elegida,
      observaciones: data.observaciones,
      email: data.email,
      telefono: data.telefono,
      empresa: data.empresa
    } as Prospecto
  },

  // Actualizar prospecto
  async update(id: string, prospecto: Partial<Prospecto>) {
    const updateData: any = {}
    
    if (prospecto.nombre) updateData.nombre = prospecto.nombre
    if (prospecto.estatus) updateData.estatus = prospecto.estatus
    if (prospecto.primerContacto) updateData.primer_contacto = prospecto.primerContacto
    if (prospecto.citaInicial) updateData.cita_inicial = prospecto.citaInicial
    if (prospecto.temasInteres) updateData.temas_interes = prospecto.temasInteres
    if (prospecto.citaCierre) updateData.cita_cierre = prospecto.citaCierre
    if (prospecto.fuenteReferencia) updateData.fuente_referencia = prospecto.fuenteReferencia
    if (prospecto.resultado) updateData.resultado = prospecto.resultado
    if (prospecto.companiaElegida) updateData.compania_elegida = prospecto.companiaElegida
    if (prospecto.observaciones) updateData.observaciones = prospecto.observaciones
    if (prospecto.email) updateData.email = prospecto.email
    if (prospecto.telefono) updateData.telefono = prospecto.telefono
    if (prospecto.empresa) updateData.empresa = prospecto.empresa

    const { data, error } = await supabase
      .from('prospectos')
      .update(updateData)
      .eq('id', id)
      .select()
      .single()
    
    if (error) throw error
    
    return {
      id: data.id,
      nombre: data.nombre,
      estatus: data.estatus,
      primerContacto: data.primer_contacto,
      citaInicial: data.cita_inicial,
      temasInteres: data.temas_interes,
      citaCierre: data.cita_cierre,
      fuenteReferencia: data.fuente_referencia,
      resultado: data.resultado,
      companiaElegida: data.compania_elegida,
      observaciones: data.observaciones,
      email: data.email,
      telefono: data.telefono,
      empresa: data.empresa
    } as Prospecto
  },

  // Eliminar prospecto
  async delete(id: string) {
    const { error } = await supabase
      .from('prospectos')
      .delete()
      .eq('id', id)
    
    if (error) throw error
  },

  // Obtener estadísticas de prospectos
  async getStats() {
    const { data, error } = await supabase
      .from('prospectos')
      .select('estatus')
    
    if (error) throw error

    const stats = {
      total: data.length,
      nuevo: data.filter(p => p.estatus === 'Nuevo').length,
      contactado: data.filter(p => p.estatus === 'Contactado').length,
      calificado: data.filter(p => p.estatus === 'Calificado').length,
      propuesta: data.filter(p => p.estatus === 'Propuesta').length,
      negociacion: data.filter(p => p.estatus === 'Negociación').length,
      ganado: data.filter(p => p.estatus === 'Ganado').length,
      perdido: data.filter(p => p.estatus === 'Perdido').length,
      enSeguimiento: data.filter(p => p.estatus === 'En seguimiento').length
    }

    return stats
  },

  // Obtener prospectos por estatus
  async getByEstatus(estatus: Prospecto['estatus']) {
    const { data, error } = await supabase
      .from('prospectos')
      .select('*')
      .eq('estatus', estatus)
      .order('primer_contacto', { ascending: false })
    
    if (error) throw error
    
    return data.map(p => ({
      id: p.id,
      nombre: p.nombre,
      estatus: p.estatus,
      primerContacto: p.primer_contacto,
      citaInicial: p.cita_inicial,
      temasInteres: p.temas_interes,
      citaCierre: p.cita_cierre,
      fuenteReferencia: p.fuente_referencia,
      resultado: p.resultado,
      companiaElegida: p.compania_elegida,
      observaciones: p.observaciones,
      email: p.email,
      telefono: p.telefono,
      empresa: p.empresa
    })) as Prospecto[]
  }
}
