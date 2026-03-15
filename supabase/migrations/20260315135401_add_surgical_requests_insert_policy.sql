-- Add INSERT policy for surgical_requests
DROP POLICY IF EXISTS "surgical_requests_insert_policy" ON public.surgical_requests;

CREATE POLICY "surgical_requests_insert_policy" 
ON public.surgical_requests 
FOR INSERT 
TO authenticated 
WITH CHECK (
  surgeon_id = auth.uid() OR 
  EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_roles.user_id = auth.uid() 
    AND user_roles.role = 'admin'
  )
);
