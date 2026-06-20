DROP POLICY IF EXISTS "Anyone can submit quiz answers" ON public.quiz_answers;
CREATE POLICY "Anyone can submit quiz answers"
  ON public.quiz_answers FOR INSERT
  TO anon, authenticated
  WITH CHECK (jsonb_typeof(answers) = 'object');

DROP POLICY IF EXISTS "Anyone can submit surprise responses" ON public.surprise_responses;
CREATE POLICY "Anyone can submit surprise responses"
  ON public.surprise_responses FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    response_type IN ('teaser', 'trailer', 'final_surprise', 'login_success')
    AND jsonb_typeof(response) = 'object'
    AND (percentage IS NULL OR (percentage >= 0 AND percentage <= 100))
  );