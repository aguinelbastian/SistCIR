-- Drop old restrictive or incorrect policies
DROP POLICY IF EXISTS "surgical_requests_surgeon_insert" ON public.surgical_requests;
DROP POLICY IF EXISTS "surgical_requests_insert_policy" ON public.surgical_requests;

-- Create the new insert policy with correct JWT claim path for user_role
CREATE POLICY "surgical_requests_insert_policy" ON public.surgical_requests
FOR INSERT
TO public
WITH CHECK (
    (
        auth.uid() = surgeon_id 
        AND (auth.jwt() -> 'app_metadata' ->> 'user_role'::text) = 'surgeon'::text
    )
    OR 
    (
        (auth.jwt() -> 'app_metadata' ->> 'user_role'::text) IN ('finance'::text, 'opme'::text, 'nursing'::text)
    )
);
