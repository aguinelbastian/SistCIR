-- Remove the permissive default policy if it exists
DROP POLICY IF EXISTS "mvp_authenticated_access" ON public.surgical_requests;

-- Allow SELECT for all authenticated users
CREATE POLICY "surgical_requests_select_policy" ON public.surgical_requests
FOR SELECT
TO authenticated
USING (true);

-- Allow UPDATE only for relevant staff roles or the surgeon who created it
CREATE POLICY "surgical_requests_update_policy" ON public.surgical_requests
FOR UPDATE
TO authenticated
USING (
    (auth.uid() = surgeon_id)
    OR
    ((auth.jwt() -> 'app_metadata' ->> 'user_role'::text) IN ('finance'::text, 'opme'::text, 'nursing'::text))
)
WITH CHECK (
    (auth.uid() = surgeon_id)
    OR
    ((auth.jwt() -> 'app_metadata' ->> 'user_role'::text) IN ('finance'::text, 'opme'::text, 'nursing'::text))
);

-- Allow DELETE for the surgeon who created it
CREATE POLICY "surgical_requests_delete_policy" ON public.surgical_requests
FOR DELETE
TO authenticated
USING (
    (auth.uid() = surgeon_id)
);
