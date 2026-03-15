-- Update the check constraint on user_roles to include 'admin'
ALTER TABLE public.user_roles DROP CONSTRAINT IF EXISTS user_roles_role_check;
ALTER TABLE public.user_roles ADD CONSTRAINT user_roles_role_check CHECK (role IN ('surgeon', 'finance', 'opme', 'nursing', 'admin'));

-- Insert Aguinel user
DO $$
DECLARE
  new_user_id uuid;
BEGIN
  -- Insert only if the user doesn't already exist
  IF NOT EXISTS (SELECT 1 FROM auth.users WHERE email = 'aguinel@admin.com') THEN
    new_user_id := gen_random_uuid();
    
    INSERT INTO auth.users (
      id, instance_id, email, encrypted_password, email_confirmed_at,
      created_at, updated_at, raw_app_meta_data, raw_user_meta_data,
      is_super_admin, role, aud,
      confirmation_token, recovery_token, email_change_token_new,
      email_change, email_change_token_current,
      phone, phone_change, phone_change_token, reauthentication_token
    ) VALUES (
      new_user_id,
      '00000000-0000-0000-0000-000000000000',
      'aguinel@admin.com',
      crypt('lbgimia', gen_salt('bf')),
      NOW(), NOW(), NOW(),
      '{"provider": "email", "providers": ["email"]}',
      '{"full_name": "Aguinel", "avatar_url": "src/assets/avatar_aguinel-ea538.jpg"}',
      false, 'authenticated', 'authenticated',
      '', '', '', '', '',
      NULL,
      '', '', ''
    );

    INSERT INTO public.user_roles (user_id, role)
    VALUES (new_user_id, 'admin');
  END IF;
END $$;
