import { useState, useEffect, useCallback } from 'react'
import { toast } from 'sonner'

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
      // Testing connection by fetching the OpenAPI spec endpoint
      const res = await fetch(`${url}/rest/v1/`, {
        method: 'GET',
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`,
        },
      })

      if (res.ok) {
        setStatus('connected')
        if (showToast) toast.success('Conectado ao SistCIR_DB com sucesso!')
        return true
      } else {
        setStatus('error')
        if (showToast) toast.error('Falha ao autenticar no banco de dados. Verifique as chaves.')
        return false
      }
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
