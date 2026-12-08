ALTER POLICY "Authenticated can read signatures"
ON storage.objects
TO authenticated
USING (
  bucket_id = 'signatures'
  AND (storage.foldername(name))[1] = (SELECT auth.uid()::text)
);

-- Regression checks evaluate the installed policy against representative files.
DO $test$
DECLARE
  policy_expression text;
  previous_sub text := current_setting('request.jwt.claim.sub', true);
  previous_claims text := current_setting('request.jwt.claims', true);
  test_case record;
  permitted boolean;
BEGIN
  SELECT qual INTO policy_expression
  FROM pg_policies
  WHERE schemaname = 'storage' AND tablename = 'objects'
    AND policyname = 'Authenticated can read signatures'
    AND cmd = 'SELECT' AND roles = ARRAY['authenticated']::name[];
  IF policy_expression IS NULL THEN
    RAISE EXCEPTION 'Signature read policy missing or incorrectly scoped';
  END IF;

  FOR test_case IN
    SELECT * FROM (VALUES
      ('11111111-1111-4111-8111-111111111111', 'signatures', '11111111-1111-4111-8111-111111111111/handtekening.png', true),
      ('11111111-1111-4111-8111-111111111111', 'signatures', '22222222-2222-4222-8222-222222222222/handtekening.png', false),
      ('11111111-1111-4111-8111-111111111111', 'vehicle-photos', '11111111-1111-4111-8111-111111111111/handtekening.png', false),
      ('11111111-1111-4111-8111-111111111111', 'signatures', 'handtekening.png', false),
      ('', 'signatures', '11111111-1111-4111-8111-111111111111/handtekening.png', false)
    ) AS cases(user_id, bucket, object_name, expected)
  LOOP
    PERFORM set_config('request.jwt.claim.sub', test_case.user_id, true);
    PERFORM set_config('request.jwt.claims', json_build_object('sub', nullif(test_case.user_id, ''))::text, true);
    EXECUTE format(
      'SELECT coalesce((%s), false) FROM (SELECT $1::text AS bucket_id, $2::text AS name) AS object',
      policy_expression
    ) INTO permitted USING test_case.bucket, test_case.object_name;
    IF permitted IS DISTINCT FROM test_case.expected THEN
      RAISE EXCEPTION 'Signature read access regression: expected %, got %', test_case.expected, permitted;
    END IF;
  END LOOP;

  PERFORM set_config('request.jwt.claim.sub', coalesce(previous_sub, ''), true);
  PERFORM set_config('request.jwt.claims', coalesce(previous_claims, ''), true);
END;
$test$;