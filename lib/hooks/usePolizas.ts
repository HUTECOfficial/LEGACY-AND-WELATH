"use client"

import { useState, useEffect } from 'react'
import { polizasService } from '@/lib/services/polizas.service'
import type { Poliza } from '@/lib/mock-data'

export function usePolizas() {
  const [polizas, setPolizas] = useState<Poliza[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const fetchPolizas = async () => {
    try {
      setLoading(true)
      const data = await polizasService.getAll()
      setPolizas(data)
      setError(null)
    } catch (err) {
      setError(err as Error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchPolizas()
  }, [])

  const createPoliza = async (poliza: Omit<Poliza, 'id'>) => {
    try {
      const newPoliza = await polizasService.create(poliza)
      setPolizas(prev => [newPoliza, ...prev])
      return newPoliza
    } catch (err) {
      setError(err as Error)
      throw err
    }
  }

  const updatePoliza = async (id: string, poliza: Partial<Poliza>) => {
    try {
      const updated = await polizasService.update(id, poliza)
      setPolizas(prev => prev.map(p => p.id === id ? updated : p))
      return updated
    } catch (err) {
      setError(err as Error)
      throw err
    }
  }

  const deletePoliza = async (id: string) => {
    try {
      await polizasService.delete(id)
      setPolizas(prev => prev.filter(p => p.id !== id))
    } catch (err) {
      setError(err as Error)
      throw err
    }
  }

  return {
    polizas,
    loading,
    error,
    refresh: fetchPolizas,
    createPoliza,
    updatePoliza,
    deletePoliza
  }
}

export function usePolizaStats() {
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true)
        const data = await polizasService.getStats()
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
