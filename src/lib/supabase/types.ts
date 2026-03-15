// AVOID UPDATING THIS FILE DIRECTLY. It is automatically generated.
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.4"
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
          city: string | null
          created_at: string
          crm: string | null
          email: string
          id: string
          is_active: boolean
          name: string | null
          phone: string | null
          photo_url: string | null
        }
        Insert: {
          city?: string | null
          created_at?: string
          crm?: string | null
          email: string
          id: string
          is_active?: boolean
          name?: string | null
          phone?: string | null
          photo_url?: string | null
        }
        Update: {
          city?: string | null
          created_at?: string
          crm?: string | null
          email?: string
          id?: string
          is_active?: boolean
          name?: string | null
          phone?: string | null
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
          status: Database["public"]["Enums"]["surgery_status"] | null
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
          status?: Database["public"]["Enums"]["surgery_status"] | null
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
          status?: Database["public"]["Enums"]["surgery_status"] | null
          surgeon_id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_surgeon_profile"
            columns: ["surgeon_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "surgical_requests_procedure_id_fkey"
            columns: ["procedure_id"]
            isOneToOne: false
            referencedRelation: "procedures"
            referencedColumns: ["id"]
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
      get_user_role: { Args: never; Returns: string }
      is_admin: { Args: never; Returns: boolean }
    }
    Enums: {
      surgery_status:
        | "requested"
        | "budget_approved"
        | "materials_separated"
        | "nursing_confirmed"
        | "canceled"
        | "canceled_by_hospital"
        | "canceled_by_surgeon"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      surgery_status: [
        "requested",
        "budget_approved",
        "materials_separated",
        "nursing_confirmed",
        "canceled",
        "canceled_by_hospital",
        "canceled_by_surgeon",
      ],
    },
  },
} as const


// ====== DATABASE EXTENDED CONTEXT (auto-generated) ======
// This section contains actual PostgreSQL column types, constraints, RLS policies,
// functions, triggers, indexes and materialized views not present in the type definitions above.
// IMPORTANT: The TypeScript types above map UUID, TEXT, VARCHAR all to "string".
// Use the COLUMN TYPES section below to know the real PostgreSQL type for each column.
// Always use the correct PostgreSQL type when writing SQL migrations.

// --- COLUMN TYPES (actual PostgreSQL types) ---
// Use this to know the real database type when writing migrations.
// "string" in TypeScript types above may be uuid, text, varchar, timestamptz, etc.
// Table: procedures
//   id: uuid (not null, default: gen_random_uuid())
//   name: text (not null)
//   setup_time_minutes: integer (not null)
//   surgical_time_minutes: integer (not null)
//   priority_weight: integer (not null)
//   created_at: timestamp with time zone (nullable, default: now())
// Table: profiles
//   id: uuid (not null)
//   name: text (nullable)
//   email: text (not null)
//   created_at: timestamp with time zone (not null, default: now())
//   is_active: boolean (not null, default: false)
//   crm: text (nullable)
//   phone: text (nullable)
//   city: text (nullable)
//   photo_url: text (nullable)
// Table: sectors
//   id: uuid (not null, default: gen_random_uuid())
//   name: text (not null)
//   telegram_chat_id: text (not null)
//   created_at: timestamp with time zone (nullable, default: now())
// Table: surgical_requests
//   id: uuid (not null, default: gen_random_uuid())
//   patient_name: text (not null)
//   medical_record: text (not null)
//   procedure_id: uuid (not null)
//   surgeon_id: uuid (not null)
//   requested_date: date (not null)
//   slot_start_time: time without time zone (not null)
//   slot_end_time: time without time zone (not null)
//   status: surgery_status (nullable, default: 'requested'::surgery_status)
//   priority_level: integer (not null)
//   created_at: timestamp with time zone (nullable, default: now())
//   updated_at: timestamp with time zone (nullable, default: now())
// Table: user_roles
//   user_id: uuid (not null)
//   role: text (not null)
//   created_at: timestamp with time zone (nullable, default: now())

// --- CONSTRAINTS ---
// Table: procedures
//   UNIQUE procedures_name_key: UNIQUE (name)
//   PRIMARY KEY procedures_pkey: PRIMARY KEY (id)
//   CHECK procedures_priority_weight_check: CHECK (((priority_weight >= 1) AND (priority_weight <= 3)))
// Table: profiles
//   FOREIGN KEY profiles_id_fkey: FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE
//   PRIMARY KEY profiles_pkey: PRIMARY KEY (id)
// Table: sectors
//   UNIQUE sectors_name_key: UNIQUE (name)
//   PRIMARY KEY sectors_pkey: PRIMARY KEY (id)
// Table: surgical_requests
//   FOREIGN KEY fk_surgeon_profile: FOREIGN KEY (surgeon_id) REFERENCES profiles(id) ON DELETE RESTRICT
//   PRIMARY KEY surgical_requests_pkey: PRIMARY KEY (id)
//   CHECK surgical_requests_priority_level_check: CHECK (((priority_level >= 1) AND (priority_level <= 3)))
//   FOREIGN KEY surgical_requests_procedure_id_fkey: FOREIGN KEY (procedure_id) REFERENCES procedures(id) ON DELETE RESTRICT
//   FOREIGN KEY surgical_requests_surgeon_id_fkey: FOREIGN KEY (surgeon_id) REFERENCES auth.users(id) ON DELETE RESTRICT
// Table: user_roles
//   PRIMARY KEY user_roles_pkey: PRIMARY KEY (user_id)
//   CHECK user_roles_role_check: CHECK ((role = ANY (ARRAY['surgeon'::text, 'finance'::text, 'opme'::text, 'nursing'::text, 'admin'::text, 'superusuario'::text])))
//   FOREIGN KEY user_roles_user_id_fkey: FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE

// --- ROW LEVEL SECURITY POLICIES ---
// Table: procedures
//   Policy "procedures_select_all" (SELECT, PERMISSIVE) roles={public}
//     USING: true
// Table: profiles
//   Policy "profiles_select_all" (SELECT, PERMISSIVE) roles={public}
//     USING: true
//   Policy "profiles_update_admin" (UPDATE, PERMISSIVE) roles={public}
//     USING: (EXISTS ( SELECT 1    FROM user_roles   WHERE ((user_roles.user_id = auth.uid()) AND (user_roles.role = 'admin'::text))))
//   Policy "profiles_update_own" (UPDATE, PERMISSIVE) roles={public}
//     USING: (auth.uid() = id)
// Table: sectors
//   Policy "sectors_select_all" (SELECT, PERMISSIVE) roles={public}
//     USING: true
// Table: surgical_requests
//   Policy "nursing_update_any_surgery" (UPDATE, PERMISSIVE) roles={public}
//     USING: ((auth.jwt() ->> 'user_role'::text) = 'Enfermagem_Robotica'::text)
//   Policy "strict_select_surgical_requests" (SELECT, PERMISSIVE) roles={public}
//     USING: ((auth.uid() = surgeon_id) OR (get_user_role() = ANY (ARRAY['finance'::text, 'opme'::text, 'nursing'::text, 'admin'::text])))
//   Policy "surgeon_update_own_surgery" (UPDATE, PERMISSIVE) roles={public}
//     USING: (auth.uid() = surgeon_id)
//   Policy "surgical_requests_delete_policy" (DELETE, PERMISSIVE) roles={authenticated}
//     USING: (auth.uid() = surgeon_id)
//   Policy "surgical_requests_insert_policy" (INSERT, PERMISSIVE) roles={authenticated}
//     WITH CHECK: ((surgeon_id = auth.uid()) OR (EXISTS ( SELECT 1    FROM user_roles   WHERE ((user_roles.user_id = auth.uid()) AND (user_roles.role = 'admin'::text)))))
//   Policy "surgical_requests_update_policy" (UPDATE, PERMISSIVE) roles={authenticated}
//     USING: ((surgeon_id = auth.uid()) OR (EXISTS ( SELECT 1    FROM user_roles   WHERE ((user_roles.user_id = auth.uid()) AND (user_roles.role = ANY (ARRAY['finance'::text, 'opme'::text, 'nursing'::text, 'admin'::text]))))))
// Table: user_roles
//   Policy "user_can_read_own_role" (SELECT, PERMISSIVE) roles={public}
//     USING: (auth.uid() = user_id)
//   Policy "user_roles_select_admin" (SELECT, PERMISSIVE) roles={authenticated}
//     USING: is_admin()
//   Policy "user_roles_select_own" (SELECT, PERMISSIVE) roles={public}
//     USING: (auth.uid() = user_id)

// --- DATABASE FUNCTIONS ---
// FUNCTION create_auth_user(text, text, text)
//   CREATE OR REPLACE FUNCTION public.create_auth_user(email text, password text, user_role text)
//    RETURNS uuid
//    LANGUAGE plpgsql
//   AS $function$
//   DECLARE
//     user_id UUID;
//   BEGIN
//     -- Inserir usuário via auth.users com campos obrigatórios preenchidos
//     INSERT INTO auth.users (
//       instance_id,
//       id,
//       aud,
//       role,
//       email,
//       encrypted_password,
//       email_confirmed_at,
//       recovery_sent_at,
//       recovery_token,
//       recovery_token_expires_at,
//       confirmation_sent_at,
//       confirmation_token,
//       confirmation_token_expires_at,
//       created_at,
//       updated_at,
//       raw_app_meta_data,
//       raw_user_meta_data,
//       is_super_admin,
//       deleted_at
//     ) VALUES (
//       '00000000-0000-0000-0000-000000000000',
//       gen_random_uuid(),
//       'authenticated',
//       'authenticated',
//       email,
//       crypt(password, gen_salt('bf')),
//       now(),
//       NULL,
//       '',
//       NULL,
//       NULL,
//       '',
//       NULL,
//       now(),
//       now(),
//       jsonb_build_object('provider', 'email', 'providers', ARRAY['email']),
//       jsonb_build_object('user_role', user_role),
//       false,
//       NULL
//     )
//     RETURNING id INTO user_id;
//   
//     -- Inserir role na tabela user_roles
//     INSERT INTO public.user_roles (user_id, role)
//     VALUES (user_id, user_role)
//     ON CONFLICT (user_id) DO UPDATE SET role = user_role;
//   
//     RETURN user_id;
//   END;
//   $function$
//   
// FUNCTION get_user_role()
//   CREATE OR REPLACE FUNCTION public.get_user_role()
//    RETURNS text
//    LANGUAGE sql
//    SECURITY DEFINER
//    SET search_path TO 'public'
//   AS $function$
//     SELECT role FROM public.user_roles WHERE user_id = auth.uid() LIMIT 1;
//   $function$
//   
// FUNCTION handle_new_user()
//   CREATE OR REPLACE FUNCTION public.handle_new_user()
//    RETURNS trigger
//    LANGUAGE plpgsql
//    SECURITY DEFINER
//   AS $function$
//   BEGIN
//     INSERT INTO public.profiles (id, email, name, crm, phone, city, photo_url)
//     VALUES (
//       NEW.id,
//       NEW.email,
//       NEW.raw_user_meta_data->>'full_name',
//       NEW.raw_user_meta_data->>'crm',
//       NEW.raw_user_meta_data->>'phone',
//       NEW.raw_user_meta_data->>'city',
//       NEW.raw_user_meta_data->>'photo_url'
//     )
//     ON CONFLICT (id) DO NOTHING;
//   
//     -- Ensure roles are processed if provided via signUp metadata
//     IF NEW.raw_user_meta_data->>'user_role' IS NOT NULL THEN
//       INSERT INTO public.user_roles (user_id, role)
//       VALUES (NEW.id, NEW.raw_user_meta_data->>'user_role')
//       ON CONFLICT (user_id) DO NOTHING;
//     END IF;
//   
//     RETURN NEW;
//   END;
//   $function$
//   
// FUNCTION handle_user_email_update()
//   CREATE OR REPLACE FUNCTION public.handle_user_email_update()
//    RETURNS trigger
//    LANGUAGE plpgsql
//    SECURITY DEFINER
//   AS $function$
//   BEGIN
//     UPDATE public.profiles SET email = NEW.email WHERE id = NEW.id;
//     RETURN NEW;
//   END;
//   $function$
//   
// FUNCTION is_admin()
//   CREATE OR REPLACE FUNCTION public.is_admin()
//    RETURNS boolean
//    LANGUAGE sql
//    SECURITY DEFINER
//   AS $function$
//     SELECT EXISTS (
//       SELECT 1 FROM public.user_roles
//       WHERE user_id = auth.uid() AND role IN ('admin', 'superusuario')
//     );
//   $function$
//   
// FUNCTION notify_sector_on_status_change()
//   CREATE OR REPLACE FUNCTION public.notify_sector_on_status_change()
//    RETURNS trigger
//    LANGUAGE plpgsql
//   AS $function$
//   BEGIN
//     RETURN NEW;
//   END;
//   $function$
//   
// FUNCTION update_surgical_requests_timestamp()
//   CREATE OR REPLACE FUNCTION public.update_surgical_requests_timestamp()
//    RETURNS trigger
//    LANGUAGE plpgsql
//   AS $function$
//   BEGIN
//     NEW.updated_at = now();
//     RETURN NEW;
//   END;
//   $function$
//   

// --- TRIGGERS ---
// Table: surgical_requests
//   surgical_requests_status_change: CREATE TRIGGER surgical_requests_status_change AFTER INSERT OR UPDATE ON public.surgical_requests FOR EACH ROW EXECUTE FUNCTION supabase_functions.http_request('https://iumxxwtcohabjgynxciv.supabase.co/functions/v1/notify-sector', 'POST', '{"Content-type":"application/json","Authorization":"Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml1bXh4d3Rjb2hhYmpneW54Y2l2Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MzUzMDAyNiwiZXhwIjoyMDg5MTA2MDI2fQ.m6QaLyKL7sYlMAzuBL4m-n_7j0JlcvCikrzJNQiX8Ow"}', '{}', '5000')
//   trigger_notify_sector_on_status_change: CREATE TRIGGER trigger_notify_sector_on_status_change AFTER UPDATE OF status ON public.surgical_requests FOR EACH ROW EXECUTE FUNCTION notify_sector_on_status_change()
//   trigger_surgical_requests_updated_at: CREATE TRIGGER trigger_surgical_requests_updated_at BEFORE UPDATE ON public.surgical_requests FOR EACH ROW EXECUTE FUNCTION update_surgical_requests_timestamp()

// --- INDEXES ---
// Table: procedures
//   CREATE UNIQUE INDEX procedures_name_key ON public.procedures USING btree (name)
// Table: sectors
//   CREATE UNIQUE INDEX sectors_name_key ON public.sectors USING btree (name)
// Table: surgical_requests
//   CREATE INDEX idx_surgical_requests_procedure_id ON public.surgical_requests USING btree (procedure_id)
//   CREATE INDEX idx_surgical_requests_requested_date ON public.surgical_requests USING btree (requested_date)
//   CREATE INDEX idx_surgical_requests_status ON public.surgical_requests USING btree (status)
//   CREATE INDEX idx_surgical_requests_surgeon_id ON public.surgical_requests USING btree (surgeon_id)

