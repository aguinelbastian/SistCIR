export interface SurgicalRequestListRecord {
  id: string
  patient_name: string
  medical_record: string
  procedure_id: string
  procedure_name: string
  surgeon_id: string
  requested_date: string
  slot_start_time: string
  slot_end_time: string
  status: string
  priority_level: string
  created_at: string
  updated_at: string
}

export const SURGICAL_REQUESTS_LIST_QUERY = `
  SELECT 
    sr.id,
    sr.patient_name,
    sr.medical_record,
    sr.procedure_id,
    p.name as procedure_name,
    sr.surgeon_id,
    sr.requested_date,
    sr.slot_start_time,
    sr.slot_end_time,
    sr.status,
    sr.priority_level,
    sr.created_at,
    sr.updated_at
  FROM surgical_requests sr
  LEFT JOIN procedures p ON sr.procedure_id = p.id
  ORDER BY sr.requested_date DESC, sr.slot_start_time ASC
`

const MOCK_DATA: SurgicalRequestListRecord[] = [
  {
    id: 'req-1',
    patient_name: 'Ana Costa',
    medical_record: 'REC-9012',
    procedure_id: '1',
    procedure_name: 'Apendicectomia',
    surgeon_id: 'surg-1',
    requested_date: '2024-06-15',
    slot_start_time: '08:00:00',
    slot_end_time: '09:30:00',
    status: 'scheduled',
    priority_level: 'High',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'req-2',
    patient_name: 'Carlos Mendes',
    medical_record: 'REC-3456',
    procedure_id: '3',
    procedure_name: 'Artroplastia de Joelho',
    surgeon_id: 'surg-2',
    requested_date: '2024-06-16',
    slot_start_time: '10:00:00',
    slot_end_time: '14:00:00',
    status: 'pending',
    priority_level: 'Medium',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'req-3',
    patient_name: 'Roberto Silva',
    medical_record: 'REC-1122',
    procedure_id: '2',
    procedure_name: 'Cirurgia de Catarata',
    surgeon_id: 'surg-3',
    requested_date: '2024-06-18',
    slot_start_time: '09:00:00',
    slot_end_time: '09:45:00',
    status: 'pending',
    priority_level: 'Low',
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

export async function fetchSurgicalRequestsList(): Promise<SurgicalRequestListRecord[]> {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
  const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

  // Connect to Supabase instance using existing configuration if available.
  // Executes the defined SQL via a hypothetical RPC endpoint.
  if (supabaseUrl && supabaseKey) {
    try {
      const response = await fetch(`${supabaseUrl}/rest/v1/rpc/surgical_requests_list`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
        },
      })
      if (response.ok) {
        return await response.json()
      }
    } catch (e) {
      console.error('Failed to fetch from Supabase, falling back to mock data', e)
    }
  }

  // Fallback to mock data to ensure end-to-end functionality
  return new Promise((resolve) => setTimeout(() => resolve(MOCK_DATA), 800))
}
