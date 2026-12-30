-- ==============================================================================
-- wefik.world — 06-website-templates.sql
-- ==============================================================================
-- PURPOSE:
--   Puts the website templates and the Local Business Bundle on sale.
--   Everything is added as a DRAFT, so nothing can be bought until step 3.
--
-- BEFORE YOU RUN IT:
--   Check the prices below. They are in paise: 99900 = ₹999.
--
-- STEPS:
--   1. Run this file in the Supabase SQL Editor.
--   2. Upload the ZIP files to the private `product-files` bucket, at exactly
--      these paths:
--        forge-gym-template/1.0.0.zip
--        meadow-school-template/1.0.0.zip
--        tend-clinic-template/1.0.0.zip
--        crumb-cafe-template/1.0.0.zip
--      `node scripts/package-templates.mjs` makes the files in dist-templates/.
--   3. Run 07-publish-templates.sql. It publishes only products whose file is
--      really there.
--   4. Buy one template with a Razorpay test payment and download it.
--      The site shows the Buy button within an hour, or straight away after a
--      redeploy.
--
-- ROLLBACK:
--   UPDATE public.products SET status = 'draft' WHERE slug IN
--     ('forge-gym-template','meadow-school-template','tend-clinic-template',
--      'crumb-cafe-template','local-business-bundle');
--   Do not delete rows that have orders or licenses.
-- ==============================================================================

BEGIN;

INSERT INTO public.categories (name, slug, description) VALUES
  ('Website Templates', 'html-templates', 'Finished websites in plain HTML, CSS and JavaScript.'),
  ('Bundles', 'bundles', 'Products sold together.')
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.products
  (title, slug, tagline, description, category_id, price_inr, is_free, is_bundle, thumbnail_url, demo_url, tech_stack, status)
SELECT v.title, v.slug, v.tagline, v.description, c.id, v.price_inr, v.is_free, false,
       'https://www.wefik.world/images/products/' || v.slug || '/1.webp',
       'https://www.wefik.world/demos/' || v.demo || '/index.html',
       ARRAY['HTML', 'CSS', 'JavaScript'], 'draft'
FROM (VALUES
  ('Forge',  'forge-gym-template',     'A bold five-page website for gyms and strength clubs.',   'Five-page gym website template with a filterable timetable, price switch and trial form.', 99900, false, 'gym'),
  ('Meadow', 'meadow-school-template', 'A cheerful five-page website for schools and nurseries.', 'Five-page school website template with admissions, fees and a filterable calendar.',        99900, false, 'school'),
  ('Tend',   'tend-clinic-template',   'A calm five-page website for clinics and doctors.',       'Five-page clinic website template with fees, doctors and appointment requests.',            99900, false, 'clinic'),
  ('Crumb',  'crumb-cafe-template',    'A free one-page website for cafes and bakeries.',         'One-page cafe website template with a menu, opening hours and bookings.',                       0, true,  'cafe')
) AS v(title, slug, tagline, description, price_inr, is_free, demo)
JOIN public.categories c ON c.slug = 'html-templates'
ON CONFLICT (slug) DO NOTHING;

-- The bundle lists its products by id, so it comes after them. Buying it issues
-- one license for each of the three.
INSERT INTO public.products
  (title, slug, tagline, description, category_id, price_inr, is_free, is_bundle, bundle_product_ids, thumbnail_url, tech_stack, status)
SELECT 'Local Business Bundle', 'local-business-bundle',
       'The gym, school and clinic templates together, for less than buying each one.',
       'Forge, Meadow and Tend in one purchase, each with its own license.',
       c.id, 249900, false, true,
       ARRAY(SELECT p.id FROM public.products p
             WHERE p.slug IN ('forge-gym-template', 'meadow-school-template', 'tend-clinic-template')
             ORDER BY p.slug),
       'https://www.wefik.world/images/products/local-business-bundle/1.webp',
       ARRAY['HTML', 'CSS', 'JavaScript'], 'draft'
FROM public.categories c WHERE c.slug = 'bundles'
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.product_versions (product_id, version, changelog, file_path, is_latest)
SELECT p.id, '1.0.0', 'First release.', p.slug || '/1.0.0.zip', true
FROM public.products p
WHERE p.slug IN ('forge-gym-template', 'meadow-school-template', 'tend-clinic-template', 'crumb-cafe-template')
  AND NOT EXISTS (SELECT 1 FROM public.product_versions v WHERE v.product_id = p.id);

COMMIT;

-- VERIFY. Expected: 5 rows, all 'draft'. The bundle shows 3 parts.
SELECT slug, price_inr / 100 AS rupees, status, cardinality(bundle_product_ids) AS parts
FROM public.products
WHERE slug LIKE '%-template' OR slug = 'local-business-bundle' ORDER BY slug;
