DO $$
DECLARE
  user_finance uuid := gen_random_uuid();
  user_opme uuid := gen_random_uuid();
  user_nursing uuid := gen_random_uuid();
  user_surgeon uuid := gen_random_uuid();
  proc_id_1 uuid := gen_random_uuid();
  proc_id_2 uuid := gen_random_uuid();
  proc_id_3 uuid := gen_random_uuid();
BEGIN
  -- Insert seed users with distinct roles in app_metadata
  INSERT INTO auth.users (
    id, instance_id, email, encrypted_password, email_confirmed_at, 
    raw_app_meta_data, raw_user_meta_data, aud, role, 
    confirmation_token, recovery_token, email_change_token_new, 
    email_change, email_change_token_current, phone_change, 
    phone_change_token, reauthentication_token
  )
  VALUES
  (user_finance, '00000000-0000-0000-0000-000000000000', 'finance@hospital.com', crypt('123456', gen_salt('bf')), NOW(), '{"provider":"email","providers":["email"],"user_role":"finance"}', '{}', 'authenticated', 'authenticated', '', '', '', '', '', '', '', ''),
  (user_opme, '00000000-0000-0000-0000-000000000000', 'opme@hospital.com', crypt('123456', gen_salt('bf')), NOW(), '{"provider":"email","providers":["email"],"user_role":"opme"}', '{}', 'authenticated', 'authenticated', '', '', '', '', '', '', '', ''),
  (user_nursing, '00000000-0000-0000-0000-000000000000', 'nursing@hospital.com', crypt('123456', gen_salt('bf')), NOW(), '{"provider":"email","providers":["email"],"user_role":"nursing"}', '{}', 'authenticated', 'authenticated', '', '', '', '', '', '', '', ''),
  (user_surgeon, '00000000-0000-0000-0000-000000000000', 'surgeon@hospital.com', crypt('123456', gen_salt('bf')), NOW(), '{"provider":"email","providers":["email"],"user_role":"surgeon"}', '{}', 'authenticated', 'authenticated', '', '', '', '', '', '', '', '');

  -- Insert some procedures
  INSERT INTO public.procedures (id, name, setup_time_minutes, surgical_time_minutes, priority_weight)
  VALUES
  (proc_id_1, 'Apendicectomia', 15, 45, 3) ON CONFLICT (name) DO NOTHING;
  
  INSERT INTO public.procedures (id, name, setup_time_minutes, surgical_time_minutes, priority_weight)
  VALUES
  (proc_id_2, 'Artroplastia de Joelho', 30, 120, 2) ON CONFLICT (name) DO NOTHING;
  
  INSERT INTO public.procedures (id, name, setup_time_minutes, surgical_time_minutes, priority_weight)
  VALUES
  (proc_id_3, 'Cirurgia de Catarata', 10, 20, 1) ON CONFLICT (name) DO NOTHING;

  -- Ensure we have the correct procedure IDs in case they already existed
  SELECT id INTO proc_id_1 FROM public.procedures WHERE name = 'Apendicectomia' LIMIT 1;
  SELECT id INTO proc_id_2 FROM public.procedures WHERE name = 'Artroplastia de Joelho' LIMIT 1;
  SELECT id INTO proc_id_3 FROM public.procedures WHERE name = 'Cirurgia de Catarata' LIMIT 1;

  -- Insert surgical requests across different statuses
  INSERT INTO public.surgical_requests (patient_name, medical_record, procedure_id, surgeon_id, requested_date, slot_start_time, slot_end_time, status, priority_level)
  VALUES
  ('João Silva', 'REC-001', proc_id_1, user_surgeon, CURRENT_DATE, '08:00:00', '09:00:00', 'requested', 3),
  ('Maria Souza', 'REC-002', proc_id_2, user_surgeon, CURRENT_DATE + interval '1 day', '10:00:00', '12:00:00', 'budget_approved', 2),
  ('Carlos Lima', 'REC-003', proc_id_3, user_surgeon, CURRENT_DATE + interval '2 days', '14:00:00', '15:00:00', 'materials_separated', 1),
  ('Ana Costa', 'REC-004', proc_id_1, user_surgeon, CURRENT_DATE + interval '3 days', '09:00:00', '10:00:00', 'nursing_confirmed', 2);
END $$;
