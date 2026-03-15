ALTER TABLE public.user_roles DROP CONSTRAINT IF EXISTS user_roles_role_check;
ALTER TABLE public.user_roles ADD CONSTRAINT user_roles_role_check CHECK (role = ANY (ARRAY['surgeon'::text, 'finance'::text, 'opme'::text, 'nursing'::text, 'admin'::text, 'superusuario'::text]));
