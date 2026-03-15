import { supabase } from '@/lib/supabase/client'

export interface UpdateSurgeryStatusPayload {
  id: string
  new_status: string
}

export async function updateSurgeryStatus({ id, new_status }: UpdateSurgeryStatusPayload) {
  const { data, error } = await supabase
    .from('surgical_requests')
    .update({ status: new_status as any })
    .eq('id', id)
    .select()
    .single()

  if (error) {
    console.error('Supabase error updating surgical request status:', error)
    throw new Error(`Failed to update status: ${error.message}`)
  }

  return data
}
