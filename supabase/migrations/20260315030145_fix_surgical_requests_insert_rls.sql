-- Drop old restrictive policy
DROP POLICY IF EXISTS "surgical_requests_surgeon_insert" ON public.surgical_requests;

-- Drop policy if it was previously created by previous migrations
DROP POLICY IF EXISTS "surgical_requests_insert_policy" ON public.surgical_requests;

-- Create the new insert policy allowing both surgeons (for their own requests) 
-- and administrative roles (for any request)
CREATE POLICY "surgical_requests_insert_policy" ON public.surgical_requests
FOR INSERT
TO public
WITH CHECK (
    (
        auth.uid() = surgeon_id 
        AND (auth.jwt() ->> 'user_role'::text) = 'surgeon'::text
    )
    OR 
    (
        (auth.jwt() ->> 'user_role'::text) IN ('finance'::text, 'opme'::text, 'nursing'::text)
    )
);
