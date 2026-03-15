export interface Procedure {
  id: string
  name: string
  setup_time_minutes: number
  surgical_time_minutes: number
  priority_weight: number
}

export type ProcedureFormData = Omit<Procedure, 'id'>
