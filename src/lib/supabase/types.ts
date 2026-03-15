// AVOID UPDATING THIS FILE DIRECTLY. It is automatically generated.
export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: '14.4'
  }
  public: {
    Tables: {
      procedures: {
        Row: {
          created_at: string | null
          id: string
          name: string
          priority_weight: number
          setup_time_minutes: number
          surgical_time_minutes: number
        }
        Insert: {
          created_at?: string | null
          id?: string
          name: string
          priority_weight: number
          setup_time_minutes: number
          surgical_time_minutes: number
        }
        Update: {
          created_at?: string | null
          id?: string
          name?: string
          priority_weight?: number
          setup_time_minutes?: number
          surgical_time_minutes?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          email: string
          id: string
          is_active: boolean
          name: string | null
          crm: string | null
          phone: string | null
          city: string | null
          photo_url: string | null
        }
        Insert: {
          created_at?: string
          email: string
          id: string
          is_active?: boolean
          name?: string | null
          crm?: string | null
          phone?: string | null
          city?: string | null
          photo_url?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          is_active?: boolean
          name?: string | null
          crm?: string | null
          phone?: string | null
          city?: string | null
          photo_url?: string | null
        }
        Relationships: []
      }
      sectors: {
        Row: {
          created_at: string | null
          id: string
          name: string
          telegram_chat_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          name: string
          telegram_chat_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          name?: string
          telegram_chat_id?: string
        }
        Relationships: []
      }
      surgical_requests: {
        Row: {
          created_at: string | null
          id: string
          medical_record: string
          patient_name: string
          priority_level: number
          procedure_id: string
          requested_date: string
          slot_end_time: string
          slot_start_time: string
          status: Database['public']['Enums']['surgery_status'] | null
          surgeon_id: string
          updated_at: string | null
        }
        Insert: {
          created_at?: string | null
          id?: string
          medical_record: string
          patient_name: string
          priority_level: number
          procedure_id: string
          requested_date: string
          slot_end_time: string
          slot_start_time: string
          status?: Database['public']['Enums']['surgery_status'] | null
          surgeon_id: string
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          medical_record?: string
          patient_name?: string
          priority_level?: number
          procedure_id?: string
          requested_date?: string
          slot_end_time?: string
          slot_start_time?: string
          status?: Database['public']['Enums']['surgery_status'] | null
          surgeon_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'fk_surgeon_profile'
            columns: ['surgeon_id']
            isOneToOne: false
            referencedRelation: 'profiles'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'surgical_requests_procedure_id_fkey'
            columns: ['procedure_id']
            isOneToOne: false
            referencedRelation: 'procedures'
            referencedColumns: ['id']
          },
        ]
      }
      user_roles: {
        Row: {
          created_at: string | null
          role: string
          user_id: string
        }
        Insert: {
          created_at?: string | null
          role: string
          user_id: string
        }
        Update: {
          created_at?: string | null
          role?: string
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      create_auth_user: {
        Args: { email: string; password: string; user_role: string }
        Returns: string
      }
      is_admin: { Args: never; Returns: boolean }
    }
    Enums: {
      surgery_status:
        | 'requested'
        | 'budget_approved'
        | 'materials_separated'
        | 'nursing_confirmed'
        | 'canceled'
        | 'canceled_by_hospital'
        | 'canceled_by_surgeon'
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
