import { supabase } from '@/lib/supabase/client'

export interface InsertSurgicalRequestPayload {
  patient_name: string
  medical_record: string
  procedure_id: string
  surgeon_id: string
  requested_date: string
  slot_start_time: string
  slot_end_time: string
  priority_level: number
  status: 'requested'
}

export async function insertSurgicalRequest(payload: InsertSurgicalRequestPayload) {
  const { data, error } = await supabase.from('surgical_requests').insert(payload).select().single()

  if (error) {
    console.error('Supabase error inserting surgical request:', error)
    throw new Error(`Failed to insert request: ${error.message}`)
  }

  return data
}
