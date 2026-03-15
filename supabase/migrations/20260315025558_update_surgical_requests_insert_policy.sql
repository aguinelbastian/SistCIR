-- Drop the existing restrictive insert policy for surgeons
DROP POLICY IF EXISTS "surgical_requests_surgeon_insert" ON public.surgical_requests;

-- Create a new insert policy that allows surgeons to insert their own requests,
-- or allows administrative roles (finance, opme, nursing) to insert requests
CREATE POLICY "surgical_requests_insert_policy" ON public.surgical_requests
FOR INSERT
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
