DO $$
DECLARE
  v_surgeon_id uuid;
  v_finance_id uuid;
  v_opme_id uuid;
  v_nursing_id uuid;
  v_encrypted_password text;
BEGIN
  -- encrypt password '123456'
  v_encrypted_password := crypt('123456', gen_salt('bf'));

  -- Surgeon
  SELECT id INTO v_surgeon_id FROM auth.users WHERE email = 'surgeon@hospital.com';
  IF v_surgeon_id IS NULL THEN
    v_surgeon_id := gen_random_uuid();
    INSERT INTO auth.users (id, instance_id, email, encrypted_password, email_confirmed_at, created_at, updated_at, raw_app_meta_data, raw_user_meta_data, is_super_admin, role, aud, confirmation_token, recovery_token, email_change_token_new, email_change, email_change_token_current, phone, phone_change, phone_change_token, reauthentication_token)
    VALUES (v_surgeon_id, '00000000-0000-0000-0000-000000000000', 'surgeon@hospital.com', v_encrypted_password, now(), now(), now(), '{"provider": "email", "providers": ["email"], "user_role": "surgeon"}', '{}', false, 'authenticated', 'authenticated', '', '', '', '', '', NULL, '', '', '');
  ELSE
    UPDATE auth.users 
    SET 
      encrypted_password = v_encrypted_password, 
      raw_app_meta_data = '{"provider": "email", "providers": ["email"], "user_role": "surgeon"}', 
      email_confirmed_at = COALESCE(email_confirmed_at, now()),
      updated_at = now()
    WHERE id = v_surgeon_id;
  END IF;

  -- Finance
  SELECT id INTO v_finance_id FROM auth.users WHERE email = 'finance@hospital.com';
  IF v_finance_id IS NULL THEN
    v_finance_id := gen_random_uuid();
    INSERT INTO auth.users (id, instance_id, email, encrypted_password, email_confirmed_at, created_at, updated_at, raw_app_meta_data, raw_user_meta_data, is_super_admin, role, aud, confirmation_token, recovery_token, email_change_token_new, email_change, email_change_token_current, phone, phone_change, phone_change_token, reauthentication_token)
    VALUES (v_finance_id, '00000000-0000-0000-0000-000000000000', 'finance@hospital.com', v_encrypted_password, now(), now(), now(), '{"provider": "email", "providers": ["email"], "user_role": "finance"}', '{}', false, 'authenticated', 'authenticated', '', '', '', '', '', NULL, '', '', '');
  ELSE
    UPDATE auth.users 
    SET 
      encrypted_password = v_encrypted_password, 
      raw_app_meta_data = '{"provider": "email", "providers": ["email"], "user_role": "finance"}', 
      email_confirmed_at = COALESCE(email_confirmed_at, now()),
      updated_at = now()
    WHERE id = v_finance_id;
  END IF;

  -- OPME
  SELECT id INTO v_opme_id FROM auth.users WHERE email = 'opme@hospital.com';
  IF v_opme_id IS NULL THEN
    v_opme_id := gen_random_uuid();
    INSERT INTO auth.users (id, instance_id, email, encrypted_password, email_confirmed_at, created_at, updated_at, raw_app_meta_data, raw_user_meta_data, is_super_admin, role, aud, confirmation_token, recovery_token, email_change_token_new, email_change, email_change_token_current, phone, phone_change, phone_change_token, reauthentication_token)
    VALUES (v_opme_id, '00000000-0000-0000-0000-000000000000', 'opme@hospital.com', v_encrypted_password, now(), now(), now(), '{"provider": "email", "providers": ["email"], "user_role": "opme"}', '{}', false, 'authenticated', 'authenticated', '', '', '', '', '', NULL, '', '', '');
  ELSE
    UPDATE auth.users 
    SET 
      encrypted_password = v_encrypted_password, 
      raw_app_meta_data = '{"provider": "email", "providers": ["email"], "user_role": "opme"}', 
      email_confirmed_at = COALESCE(email_confirmed_at, now()),
      updated_at = now()
    WHERE id = v_opme_id;
  END IF;

  -- Nursing
  SELECT id INTO v_nursing_id FROM auth.users WHERE email = 'nursing@hospital.com';
  IF v_nursing_id IS NULL THEN
    v_nursing_id := gen_random_uuid();
    INSERT INTO auth.users (id, instance_id, email, encrypted_password, email_confirmed_at, created_at, updated_at, raw_app_meta_data, raw_user_meta_data, is_super_admin, role, aud, confirmation_token, recovery_token, email_change_token_new, email_change, email_change_token_current, phone, phone_change, phone_change_token, reauthentication_token)
    VALUES (v_nursing_id, '00000000-0000-0000-0000-000000000000', 'nursing@hospital.com', v_encrypted_password, now(), now(), now(), '{"provider": "email", "providers": ["email"], "user_role": "nursing"}', '{}', false, 'authenticated', 'authenticated', '', '', '', '', '', NULL, '', '', '');
  ELSE
    UPDATE auth.users 
    SET 
      encrypted_password = v_encrypted_password, 
      raw_app_meta_data = '{"provider": "email", "providers": ["email"], "user_role": "nursing"}', 
      email_confirmed_at = COALESCE(email_confirmed_at, now()),
      updated_at = now()
    WHERE id = v_nursing_id;
  END IF;

  -- Ensure token columns are not NULL for all users to prevent GoTrue 500 error
  UPDATE auth.users
  SET
    confirmation_token = COALESCE(confirmation_token, ''),
    recovery_token = COALESCE(recovery_token, ''),
    email_change_token_new = COALESCE(email_change_token_new, ''),
    email_change = COALESCE(email_change, ''),
    email_change_token_current = COALESCE(email_change_token_current, ''),
    phone_change = COALESCE(phone_change, ''),
    phone_change_token = COALESCE(phone_change_token, ''),
    reauthentication_token = COALESCE(reauthentication_token, '')
  WHERE
    confirmation_token IS NULL OR recovery_token IS NULL
    OR email_change_token_new IS NULL OR email_change IS NULL
    OR email_change_token_current IS NULL
    OR phone_change IS NULL OR phone_change_token IS NULL
    OR reauthentication_token IS NULL;

  -- Ensure phone is NULL instead of ''
  UPDATE auth.users
  SET phone = NULL
  WHERE phone = '';

END $$;
