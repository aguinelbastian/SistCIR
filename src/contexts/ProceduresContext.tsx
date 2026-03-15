import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
} from 'react'
import { Procedure, ProcedureFormData } from '@/types/procedure'
import { supabase } from '@/lib/supabase/client'
import { toast } from 'sonner'

interface ProceduresContextData {
  procedures: Procedure[]
  isLoading: boolean
  addProcedure: (data: ProcedureFormData) => Promise<void>
  updateProcedure: (id: string, data: ProcedureFormData) => Promise<void>
  deleteProcedure: (id: string) => Promise<void>
  refreshProcedures: () => Promise<void>
}

const ProceduresContext = createContext<ProceduresContextData | undefined>(undefined)

export function ProceduresProvider({ children }: { children: ReactNode }) {
  const [procedures, setProcedures] = useState<Procedure[]>([])
  const [isLoading, setIsLoading] = useState(true)

  const fetchProcedures = useCallback(async () => {
    setIsLoading(true)
    const { data, error } = await supabase
      .from('procedures')
      .select('*')
      .order('name', { ascending: true })

    if (error) {
      toast.error('Erro ao buscar procedimentos', { description: error.message })
    } else {
      setProcedures(data as Procedure[])
    }
    setIsLoading(false)
  }, [])

  useEffect(() => {
    fetchProcedures()
  }, [fetchProcedures])

  const addProcedure = async (data: ProcedureFormData) => {
    const { data: newProc, error } = await supabase
      .from('procedures')
      .insert(data)
      .select()
      .single()

    if (error) {
      toast.error('Erro ao adicionar procedimento', { description: error.message })
      throw error
    }

    setProcedures((prev) =>
      [...prev, newProc as Procedure].sort((a, b) => a.name.localeCompare(b.name)),
    )
    toast.success('Procedimento adicionado', {
      description: 'O procedimento foi registrado com sucesso.',
    })
  }

  const updateProcedure = async (id: string, data: ProcedureFormData) => {
    const { data: updatedProc, error } = await supabase
      .from('procedures')
      .update(data)
      .eq('id', id)
      .select()
      .single()

    if (error) {
      toast.error('Erro ao atualizar procedimento', { description: error.message })
      throw error
    }

    setProcedures((prev) => prev.map((p) => (p.id === id ? (updatedProc as Procedure) : p)))
    toast.success('Procedimento atualizado', { description: 'As alterações foram salvas.' })
  }

  const deleteProcedure = async (id: string) => {
    const { error } = await supabase.from('procedures').delete().eq('id', id)

    if (error) {
      if (error.code === '23503') {
        toast.error('Ação não permitida', {
          description: 'Este procedimento está em uso e não pode ser excluído.',
        })
      } else {
        toast.error('Erro ao excluir', { description: error.message })
      }
      throw error
    }

    setProcedures((prev) => prev.filter((p) => p.id !== id))
    toast.success('Procedimento excluído', {
      description: 'O registro foi removido permanentemente.',
    })
  }

  return React.createElement(
    ProceduresContext.Provider,
    {
      value: {
        procedures,
        isLoading,
        addProcedure,
        updateProcedure,
        deleteProcedure,
        refreshProcedures: fetchProcedures,
      },
    },
    children,
  )
}

export function useProcedures() {
  const context = useContext(ProceduresContext)
  if (!context) {
    throw new Error('useProcedures must be used within a ProceduresProvider')
  }
  return context
}
