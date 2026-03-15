import { supabase } from '@/lib/supabase/client'

export interface ProcedureListRecord {
  id: string
  name: string
  setup_time_minutes: number
  surgical_time_minutes: number
  priority_weight: number
  created_at?: string | null
}

export async function fetchProceduresList(): Promise<ProcedureListRecord[]> {
  try {
    const { data, error } = await supabase.from('procedures').select('*').order('name')

    if (error) {
      console.error('Failed to fetch from Supabase', error)
      return []
    }

    return data as ProcedureListRecord[]
  } catch (e) {
    console.error('Failed to fetch procedures from Supabase', e)
    return []
  }
}
