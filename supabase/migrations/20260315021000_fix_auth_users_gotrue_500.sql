DO $$
BEGIN
  -- Fix token columns for all users (cannot be NULL due to GoTrue requirements)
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

  -- Fix phone column (must be NULL, not empty string, due to UNIQUE constraint)
  UPDATE auth.users
  SET phone = NULL
  WHERE phone = '';

  -- Standardize metadata for role-based access control
  UPDATE auth.users
  SET raw_app_meta_data = COALESCE(raw_app_meta_data, '{}'::jsonb) || '{"user_role":"surgeon"}'::jsonb
  WHERE email = 'surgeon@hospital.com';

  UPDATE auth.users
  SET raw_app_meta_data = COALESCE(raw_app_meta_data, '{}'::jsonb) || '{"user_role":"finance"}'::jsonb
  WHERE email = 'finance@hospital.com';

  UPDATE auth.users
  SET raw_app_meta_data = COALESCE(raw_app_meta_data, '{}'::jsonb) || '{"user_role":"opme"}'::jsonb
  WHERE email = 'opme@hospital.com';

  UPDATE auth.users
  SET raw_app_meta_data = COALESCE(raw_app_meta_data, '{}'::jsonb) || '{"user_role":"nursing"}'::jsonb
  WHERE email = 'nursing@hospital.com';
END $$;
