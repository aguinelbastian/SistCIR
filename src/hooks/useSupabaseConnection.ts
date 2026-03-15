import { useState, useEffect, useCallback } from 'react'
import { toast } from 'sonner'
import { supabase } from '@/lib/supabase/client'

type ConnectionStatus = 'testing' | 'connected' | 'error'

export function useSupabaseConnection() {
  const [status, setStatus] = useState<ConnectionStatus>('testing')

  const testConnection = useCallback(async (showToast = false) => {
    setStatus('testing')
    const url = import.meta.env.VITE_SUPABASE_URL
    const key = import.meta.env.VITE_SUPABASE_ANON_KEY

    if (!url || !key) {
      setStatus('error')
      if (showToast) toast.error('Credenciais do Supabase não configuradas no ambiente.')
      return false
    }

    try {
      // Testing connection by fetching a single row from a valid table
      // This avoids the 401 Unauthorized error returned when querying /rest/v1/ directly
      const { error } = await supabase.from('procedures').select('id').limit(1)

      if (
        error &&
        (error.code === 'FETCH_ERROR' ||
          error.message.includes('Failed to fetch') ||
          error.message.includes('NetworkError'))
      ) {
        setStatus('error')
        if (showToast) toast.error('Falha de rede ao conectar ao banco de dados.')
        return false
      }

      // If there is no error or just a non-network error (like RLS), we've successfully reached the DB.
      setStatus('connected')
      if (showToast) toast.success('Conectado ao SistCIR_DB com sucesso!')
      return true
    } catch (err) {
      setStatus('error')
      if (showToast) toast.error('Erro de rede ao conectar ao banco de dados SistCIR_DB.')
      return false
    }
  }, [])

  useEffect(() => {
    testConnection()
  }, [testConnection])

  return { status, testConnection }
}
