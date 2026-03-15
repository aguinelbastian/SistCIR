import { supabase } from '@/lib/supabase/client'

export interface InsertSurgicalRequestPayload {
  patient_name: string
  medical_record: string
  procedure_id: string
  surgeon_id: string
  requested_date: string
  slot_start_time: string
  slot_end_time: string
  status?: 'requested' | 'budget_approved' | 'materials_separated' | 'nursing_confirmed' | null
  priority_level: number
}

export async function insertSurgicalRequest(payload: InsertSurgicalRequestPayload) {
  const { data, error } = await supabase.from('surgical_requests').insert(payload).select().single()

  if (error) {
    console.error('Supabase error inserting surgical request:', error)
    throw new Error(`Failed to insert surgical request: ${error.message}`)
  }

  return data
}
