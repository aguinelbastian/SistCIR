-- Ensure photo_url column exists in the profiles table
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS photo_url TEXT;
