-- Add new fields to public.profiles table
ALTER TABLE public.profiles 
ADD COLUMN IF NOT EXISTS crm TEXT,
ADD COLUMN IF NOT EXISTS phone TEXT,
ADD COLUMN IF NOT EXISTS city TEXT,
ADD COLUMN IF NOT EXISTS photo_url TEXT;

-- Recreate trigger to sync user_metadata into profiles correctly
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, name, crm, phone, city, photo_url)
  VALUES (
    NEW.id,
    NEW.email,
    NEW.raw_user_meta_data->>'full_name',
    NEW.raw_user_meta_data->>'crm',
    NEW.raw_user_meta_data->>'phone',
    NEW.raw_user_meta_data->>'city',
    NEW.raw_user_meta_data->>'photo_url'
  )
  ON CONFLICT (id) DO NOTHING;

  -- Ensure roles are processed if provided via signUp metadata
  IF NEW.raw_user_meta_data->>'user_role' IS NOT NULL THEN
    INSERT INTO public.user_roles (user_id, role)
    VALUES (NEW.id, NEW.raw_user_meta_data->>'user_role')
    ON CONFLICT (user_id) DO NOTHING;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Ensure users can update their own profile data
DROP POLICY IF EXISTS "profiles_update_own" ON public.profiles;
CREATE POLICY "profiles_update_own" ON public.profiles 
FOR UPDATE USING (auth.uid() = id);

-- Create storage bucket for avatars
INSERT INTO storage.buckets (id, name, public) 
VALUES ('avatars', 'avatars', true) 
ON CONFLICT (id) DO NOTHING;

-- Avatars bucket storage policies (Public read, authenticated and anonymous uploads allowed for registration flow)
DROP POLICY IF EXISTS "Avatar images are publicly accessible" ON storage.objects;
CREATE POLICY "Avatar images are publicly accessible" ON storage.objects 
FOR SELECT USING (bucket_id = 'avatars');

DROP POLICY IF EXISTS "Anyone can upload an avatar" ON storage.objects;
CREATE POLICY "Anyone can upload an avatar" ON storage.objects 
FOR INSERT WITH CHECK (bucket_id = 'avatars');

DROP POLICY IF EXISTS "Anyone can update an avatar" ON storage.objects;
CREATE POLICY "Anyone can update an avatar" ON storage.objects 
FOR UPDATE USING (bucket_id = 'avatars');

-- Add Foreign Key to surgical_requests to easily query surgeon details
ALTER TABLE public.surgical_requests
  DROP CONSTRAINT IF EXISTS fk_surgeon_profile,
  ADD CONSTRAINT fk_surgeon_profile
  FOREIGN KEY (surgeon_id)
  REFERENCES public.profiles(id)
  ON DELETE RESTRICT;
