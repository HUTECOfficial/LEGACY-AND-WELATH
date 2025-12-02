"use client"

import { useState, useEffect } from 'react'
import { citasService } from '@/lib/services/citas.service'
import type { Cita } from '@/lib/mock-data'

export function useCitas() {
  const [citas, setCitas] = useState<Cita[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const fetchCitas = async () => {
    try {
      setLoading(true)
      const data = await citasService.getAll()
      setCitas(data)
      setError(null)
    } catch (err) {
      setError(err as Error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCitas()
  }, [])

  const createCita = async (cita: Omit<Cita, 'id'>) => {
    try {
      const newCita = await citasService.create(cita)
      setCitas(prev => [newCita, ...prev])
      return newCita
    } catch (err) {
      setError(err as Error)
      throw err
    }
  }

  const updateCita = async (id: string, cita: Partial<Cita>) => {
    try {
      const updated = await citasService.update(id, cita)
      setCitas(prev => prev.map(c => c.id === id ? updated : c))
      return updated
    } catch (err) {
      setError(err as Error)
      throw err
    }
  }

  const deleteCita = async (id: string) => {
    try {
      await citasService.delete(id)
      setCitas(prev => prev.filter(c => c.id !== id))
    } catch (err) {
      setError(err as Error)
      throw err
    }
  }

  return {
    citas,
    loading,
    error,
    refresh: fetchCitas,
    createCita,
    updateCita,
    deleteCita
  }
}

export function useCitaStats() {
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true)
        const data = await citasService.getStats()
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
