COMMIT;

ALTER TYPE public.surgery_status ADD VALUE IF NOT EXISTS 'canceled_by_hospital';
ALTER TYPE public.surgery_status ADD VALUE IF NOT EXISTS 'canceled_by_surgeon';
