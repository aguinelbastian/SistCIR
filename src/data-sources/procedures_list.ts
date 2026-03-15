import { supabase } from '@/lib/supabase/client'

export interface ProcedureListRecord {
  id: string
  name: string
  setup_time_minutes: number
  surgical_time_minutes: number
  priority_weight: number
}

export async function fetchProceduresList(): Promise<ProcedureListRecord[]> {
  const { data, error } = await supabase
    .from('procedures')
    .select('id, name, setup_time_minutes, surgical_time_minutes, priority_weight')
    .order('name', { ascending: true })

  if (error) {
    console.error('Error fetching procedures list:', error)
    throw new Error(`Failed to fetch procedures: ${error.message}`)
  }

  return data as ProcedureListRecord[]
}
