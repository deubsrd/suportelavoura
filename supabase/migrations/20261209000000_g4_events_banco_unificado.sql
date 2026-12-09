-- Link Hub: contador de cliques do card G4 Valley, agora no banco unificado crm-lavoura.
CREATE TABLE IF NOT EXISTS public.g4_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  kind text NOT NULL CHECK (kind IN ('download', 'diagnostico')),
  file text CHECK (file IS NULL OR char_length(file) <= 80)
);

ALTER TABLE public.g4_events ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anon registra clique g4" ON public.g4_events;
CREATE POLICY "Anon registra clique g4"
  ON public.g4_events FOR INSERT TO anon
  WITH CHECK (
    kind IN ('download', 'diagnostico')
    AND (file IS NULL OR char_length(file) <= 80)
    AND created_at BETWEEN now() - interval '1 minute' AND now() + interval '1 minute'
  );

GRANT INSERT ON public.g4_events TO anon;

CREATE OR REPLACE FUNCTION public.g4_download_count()
RETURNS bigint
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = public
AS $$ SELECT count(*) FROM public.g4_events WHERE kind = 'download' $$;

REVOKE ALL ON FUNCTION public.g4_download_count() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.g4_download_count() TO anon, authenticated;

NOTIFY pgrst, 'reload schema';
