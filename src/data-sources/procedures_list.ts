import { supabase } from '@/lib/supabase/client'

export interface ProcedureListRecord {
  id: string
  name: string
  priority_weight: number
  setup_time_minutes: number
  surgical_time_minutes: number
}

export async function fetchProceduresList(): Promise<ProcedureListRecord[]> {
  const { data, error } = await supabase.from('procedures').select('*').order('name')

  if (error) {
    throw error
  }

  return data || []
}
