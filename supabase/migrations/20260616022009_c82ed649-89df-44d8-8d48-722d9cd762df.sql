CREATE TABLE IF NOT EXISTS public.quiz_answers (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  answers JSONB NOT NULL,
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.quiz_answers TO anon, authenticated;
GRANT ALL ON public.quiz_answers TO service_role;
ALTER TABLE public.quiz_answers ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Anyone can submit quiz answers" ON public.quiz_answers;
CREATE POLICY "Anyone can submit quiz answers"
  ON public.quiz_answers FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

CREATE TABLE IF NOT EXISTS public.surprise_responses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  response_type TEXT NOT NULL,
  response JSONB NOT NULL,
  percentage INTEGER,
  submitted_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT INSERT ON public.surprise_responses TO anon, authenticated;
GRANT ALL ON public.surprise_responses TO service_role;
ALTER TABLE public.surprise_responses ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Anyone can submit surprise responses" ON public.surprise_responses;
CREATE POLICY "Anyone can submit surprise responses"
  ON public.surprise_responses FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);