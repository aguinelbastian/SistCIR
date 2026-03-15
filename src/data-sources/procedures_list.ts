export interface ProcedureListRecord {
  id: string
  name: string
  setup_time_minutes: number
  surgical_time_minutes: number
  priority_weight: number
  created_at?: string
  updated_at?: string
}

const MOCK_DATA: ProcedureListRecord[] = [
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

export async function fetchProceduresList(): Promise<ProcedureListRecord[]> {
  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
  const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

  if (supabaseUrl && supabaseKey) {
    try {
      const response = await fetch(`${supabaseUrl}/rest/v1/rpc/procedures_list`, {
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

  return new Promise((resolve) => setTimeout(() => resolve(MOCK_DATA), 800))
}
