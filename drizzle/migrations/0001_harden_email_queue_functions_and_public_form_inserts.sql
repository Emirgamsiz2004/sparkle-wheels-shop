ALTER FUNCTION public.move_to_dlq(text, text, bigint, jsonb) SET search_path = '';
ALTER FUNCTION public.read_email_batch(text, integer, integer) SET search_path = '';
ALTER FUNCTION public.enqueue_email(text, jsonb) SET search_path = '';
ALTER FUNCTION public.delete_email(text, bigint) SET search_path = '';

DROP POLICY IF EXISTS "Anyone can submit contact form" ON public.contact_aanmeldingen;
CREATE POLICY "Anyone can submit contact form"
ON public.contact_aanmeldingen
FOR INSERT
TO anon, authenticated
WITH CHECK (
  status = 'nieuw'
  AND char_length(btrim(naam)) BETWEEN 1 AND 200
  AND char_length(email) BETWEEN 3 AND 320
  AND position('@' in email) > 1
  AND char_length(btrim(bericht)) BETWEEN 1 AND 5000
  AND (telefoon IS NULL OR char_length(telefoon) <= 50)
);

DROP POLICY IF EXISTS "Anyone can submit consignatie" ON public.consignatie_aanmeldingen;
CREATE POLICY "Anyone can submit consignatie"
ON public.consignatie_aanmeldingen
FOR INSERT
TO anon, authenticated
WITH CHECK (
  char_length(btrim(naam)) BETWEEN 1 AND 200
  AND char_length(email) BETWEEN 3 AND 320
  AND position('@' in email) > 1
  AND char_length(btrim(telefoon)) BETWEEN 1 AND 50
  AND char_length(merk) <= 100
  AND char_length(model) <= 150
  AND char_length(bouwjaar) <= 20
  AND char_length(km_stand) <= 30
  AND (kenteken IS NULL OR char_length(kenteken) <= 20)
  AND (opmerkingen IS NULL OR char_length(opmerkingen) <= 5000)
  AND COALESCE(cardinality(foto_urls), 0) = 0
);