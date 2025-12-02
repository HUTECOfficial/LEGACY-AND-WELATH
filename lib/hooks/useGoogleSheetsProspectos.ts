import { useState, useEffect, useCallback } from 'react'

// Configuración de Google Sheets - llamada directa desde el cliente
const SPREADSHEET_ID = '1bp9ubgWFJ_pE3bshoLTFhgCdBrjKPUxzc88TXPoykgQ'
const SHEET_NAME = 'Hoja 1'
const API_KEY = 'AIzaSyB9SjX1ccWJh0Y9ZK5MJBamfqxc3Gv4iMM'

export interface ProspectoSheet {
  id?: string
  nombre: string
  estatus: string
  primerContacto: string
  citaInicial: string
  temasInteres: string
  citaCierre: string
  fuenteReferencia: string
  resultado: string
  companiaElegida: string
  observaciones: string
}

interface UseGoogleSheetsProspectosReturn {
  prospectos: ProspectoSheet[]
  loading: boolean
  error: string | null
  source: string
  refresh: () => void
}

export function useGoogleSheetsProspectos(): UseGoogleSheetsProspectosReturn {
  const [prospectos, setProspectos] = useState<ProspectoSheet[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [source, setSource] = useState<string>('')

  const fetchProspectos = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      // Llamar directamente a Google Sheets API desde el cliente
      const range = `${SHEET_NAME}!A2:J100`
      const url = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/${encodeURIComponent(range)}?key=${API_KEY}`

      const response = await fetch(url)
      
      if (!response.ok) {
        throw new Error('Error al cargar datos desde Google Sheets')
      }

      const result = await response.json()
      const rows = result.values || []

      const data: ProspectoSheet[] = rows
        .filter((row: string[]) => row[0])
        .map((row: string[], index: number) => ({
          id: `sheet-${index + 1}`,
          nombre: row[0] || '',
          estatus: row[1] || '',
          primerContacto: row[2] || '',
          citaInicial: row[3] || '',
          temasInteres: row[4] || '',
          citaCierre: row[5] || '',
          fuenteReferencia: row[6] || '',
          resultado: row[7] || '',
          companiaElegida: row[8] || '',
          observaciones: row[9] || ''
        }))

      setProspectos(data)
      setSource('google-sheets')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar contactos')
      console.error('Error fetching from Google Sheets:', err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchProspectos()
  }, [fetchProspectos])

  return {
    prospectos,
    loading,
    error,
    source,
    refresh: fetchProspectos
  }
}
