export interface InsertSurgicalRequestPayload {
  patient_name: string
  medical_record: string
  procedure_id: string
  surgeon_id: string
  requested_date: string
  slot_start_time: string
  slot_end_time: string
  status: string
  priority_level: string
}

export async function insertSurgicalRequest(payload: InsertSurgicalRequestPayload) {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
  const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

  if (supabaseUrl && supabaseKey) {
    const response = await fetch(`${supabaseUrl}/rest/v1/surgical_requests`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: supabaseKey,
        Authorization: `Bearer ${supabaseKey}`,
        Prefer: 'return=representation',
      },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      throw new Error(`Failed to insert surgical request: ${response.statusText}`)
    }

    return await response.json()
  }

  // Fallback to mock data when Supabase credentials are not available
  return new Promise((resolve) =>
    setTimeout(() => {
      console.log('Mock inserting surgical request:', payload)
      resolve([{ ...payload, id: `mock-${Date.now()}` }])
    }, 800),
  )
}
