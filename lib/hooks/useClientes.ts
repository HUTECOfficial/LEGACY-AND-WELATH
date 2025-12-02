"use client"

import { useState, useEffect } from 'react'
import { clientesService } from '@/lib/services/clientes.service'
import type { Cliente } from '@/lib/mock-data'

export function useClientes() {
  const [clientes, setClientes] = useState<Cliente[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  const fetchClientes = async () => {
    try {
      setLoading(true)
      const data = await clientesService.getAll()
      setClientes(data)
      setError(null)
    } catch (err) {
      setError(err as Error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchClientes()
  }, [])

  const createCliente = async (cliente: Omit<Cliente, 'id'>) => {
    try {
      const newCliente = await clientesService.create(cliente)
      setClientes(prev => [newCliente, ...prev])
      return newCliente
    } catch (err) {
      setError(err as Error)
      throw err
    }
  }

  const updateCliente = async (id: string, cliente: Partial<Cliente>) => {
    try {
      const updated = await clientesService.update(id, cliente)
      setClientes(prev => prev.map(c => c.id === id ? updated : c))
      return updated
    } catch (err) {
      setError(err as Error)
      throw err
    }
  }

  const deleteCliente = async (id: string) => {
    try {
      await clientesService.delete(id)
      setClientes(prev => prev.filter(c => c.id !== id))
    } catch (err) {
      setError(err as Error)
      throw err
    }
  }

  return {
    clientes,
    loading,
    error,
    refresh: fetchClientes,
    createCliente,
    updateCliente,
    deleteCliente
  }
}

export function useClienteStats() {
  const [stats, setStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true)
        const data = await clientesService.getStats()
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
