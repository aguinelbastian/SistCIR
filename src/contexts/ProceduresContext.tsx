import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { Procedure, ProcedureFormData } from '@/types/procedure'
import { toast } from 'sonner'

interface ProceduresContextData {
  procedures: Procedure[]
  isLoading: boolean
  addProcedure: (data: ProcedureFormData) => void
  updateProcedure: (id: string, data: ProcedureFormData) => void
  deleteProcedure: (id: string) => void
}

const initialMockData: Procedure[] = [
  {
    id: '1',
    name: 'Apendicectomia',
    setup_time_minutes: 15,
    surgical_time_minutes: 45,
    priority_weight: 8,
  },
  {
    id: '2',
    name: 'Cirurgia de Catarata',
    setup_time_minutes: 10,
    surgical_time_minutes: 20,
    priority_weight: 4,
  },
  {
    id: '3',
    name: 'Artroplastia de Joelho',
    setup_time_minutes: 30,
    surgical_time_minutes: 120,
    priority_weight: 6,
  },
  {
    id: '4',
    name: 'Colecistectomia Laparoscópica',
    setup_time_minutes: 20,
    surgical_time_minutes: 60,
    priority_weight: 7,
  },
  {
    id: '5',
    name: 'Retirada de Cisto',
    setup_time_minutes: 10,
    surgical_time_minutes: 15,
    priority_weight: 2,
  },
]

const ProceduresContext = createContext<ProceduresContextData | undefined>(undefined)

export function ProceduresProvider({ children }: { children: ReactNode }) {
  const [procedures, setProcedures] = useState<Procedure[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate API fetch delay
    const timer = setTimeout(() => {
      setProcedures(initialMockData.sort((a, b) => a.name.localeCompare(b.name)))
      setIsLoading(false)
    }, 800)
    return () => clearTimeout(timer)
  }, [])

  const addProcedure = (data: ProcedureFormData) => {
    const newProcedure = { ...data, id: Math.random().toString(36).substring(7) }
    setProcedures((prev) => [...prev, newProcedure])
    toast.success('Procedimento adicionado', {
      description: 'O procedimento foi registrado com sucesso.',
    })
  }

  const updateProcedure = (id: string, data: ProcedureFormData) => {
    setProcedures((prev) => prev.map((p) => (p.id === id ? { ...p, ...data } : p)))
    toast.success('Procedimento atualizado', { description: 'As alterações foram salvas.' })
  }

  const deleteProcedure = (id: string) => {
    setProcedures((prev) => prev.filter((p) => p.id !== id))
    toast.success('Procedimento excluído', {
      description: 'O registro foi removido permanentemente.',
    })
  }

  return React.createElement(
    ProceduresContext.Provider,
    { value: { procedures, isLoading, addProcedure, updateProcedure, deleteProcedure } },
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
