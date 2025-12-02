"use client"

import { useState, useEffect } from 'react'
import { cobranzasService, type Cobranza } from '@/lib/services/cobranzas.service'

export function useCobranzas() {
  const [cobranzas, setCobranzas] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const fetchCobranzas = async () => {
    try {
      setLoading(true)
      const data = await cobranzasService.getAll()
      setCobranzas(data)
      setError(null)
    } catch (err) {
      setError(err as Error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCobranzas()
  }, [])

  const createCobranza = async (cobranza: Omit<Cobranza, 'id' | 'created_at' | 'updated_at'>) => {
    try {
      const newCobranza = await cobranzasService.create(cobranza)
      await fetchCobranzas() // Refrescar para obtener datos relacionados
      return newCobranza
    } catch (err) {
      setError(err as Error)
      throw err
    }
  }

  const updateCobranza = async (id: string, cobranza: Partial<Cobranza>) => {
    try {
      const updated = await cobranzasService.update(id, cobranza)
      await fetchCobranzas() // Refrescar para obtener datos relacionados
      return updated
    } catch (err) {
      setError(err as Error)
      throw err
    }
  }

  const deleteCobranza = async (id: string) => {
    try {
      await cobranzasService.delete(id)
      setCobranzas(prev => prev.filter(c => c.id !== id))
    } catch (err) {
      setError(err as Error)
      throw err
    }
  }

  return {
    cobranzas,
    loading,
    error,
    refresh: fetchCobranzas,
    createCobranza,
    updateCobranza,
    deleteCobranza
  }
}

export function useCobranzaStats() {
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true)
        const data = await cobranzasService.getStats()
        setStats(data)
        setError(null)
      } catch (err) {
        setError(err as Error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  return { stats, loading, error }
}
