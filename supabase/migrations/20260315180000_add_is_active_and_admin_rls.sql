-- Migration to add is_active to profiles and fix user_roles RLS

-- 1. Add is_active column to profiles with default false for new registrations
ALTER TABLE public.profiles ADD COLUMN is_active BOOLEAN NOT NULL DEFAULT false;

-- Update existing users to be active by default so we don't lock out current testers
UPDATE public.profiles SET is_active = true;

-- 2. Function to check if user is admin/superusuario (SECURITY DEFINER bypasses RLS)
-- This avoids infinite recursion when querying user_roles from inside a policy on user_roles
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN
LANGUAGE sql SECURITY DEFINER
AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = auth.uid() AND role IN ('admin', 'superusuario')
  );
$$;

-- 3. RLS Policy to allow admins to see all user_roles
CREATE POLICY "user_roles_select_admin" ON public.user_roles
    FOR SELECT
    TO authenticated
    USING ( public.is_admin() );
