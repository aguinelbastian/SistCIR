-- Ensure the admin role can update any surgical request
DROP POLICY IF EXISTS "surgical_requests_update_policy" ON public.surgical_requests;

CREATE POLICY "surgical_requests_update_policy" 
ON public.surgical_requests 
FOR UPDATE 
TO authenticated 
USING (
  surgeon_id = auth.uid() OR 
  EXISTS (
    SELECT 1 FROM public.user_roles 
    WHERE user_roles.user_id = auth.uid() 
    AND user_roles.role IN ('finance', 'opme', 'nursing', 'admin')
  )
);
