"use client"

import { useState, useEffect } from 'react'
import { prospectosService } from '@/lib/services/prospectos.service'
import type { Prospecto } from '@/lib/mock-data'

export function useProspectos() {
  const [prospectos, setProspectos] = useState<Prospecto[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const fetchProspectos = async () => {
    try {
      setLoading(true)
      const data = await prospectosService.getAll()
      setProspectos(data)
      setError(null)
    } catch (err) {
      setError(err as Error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProspectos()
  }, [])

  const createProspecto = async (prospecto: Omit<Prospecto, 'id'>) => {
    try {
      const newProspecto = await prospectosService.create(prospecto)
      setProspectos(prev => [newProspecto, ...prev])
      return newProspecto
    } catch (err) {
      setError(err as Error)
      throw err
    }
  }

  const updateProspecto = async (id: string, prospecto: Partial<Prospecto>) => {
    try {
      const updated = await prospectosService.update(id, prospecto)
      setProspectos(prev => prev.map(p => p.id === id ? updated : p))
      return updated
    } catch (err) {
      setError(err as Error)
      throw err
    }
  }

  const deleteProspecto = async (id: string) => {
    try {
      await prospectosService.delete(id)
      setProspectos(prev => prev.filter(p => p.id !== id))
    } catch (err) {
      setError(err as Error)
      throw err
    }
  }

  return {
    prospectos,
    loading,
    error,
    refresh: fetchProspectos,
    createProspecto,
    updateProspecto,
    deleteProspecto
  }
}

export function useProspectoStats() {
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true)
        const data = await prospectosService.getStats()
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
