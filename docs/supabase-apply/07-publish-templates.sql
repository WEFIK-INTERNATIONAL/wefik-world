-- ==============================================================================
-- wefik.world — 07-publish-templates.sql
-- ==============================================================================
-- Run after 06-website-templates.sql and after uploading the ZIP files.
-- Publishes each template whose file is in the `product-files` bucket, then the
-- bundle once all three of its parts are published. Safe to run again.
-- ==============================================================================

BEGIN;

UPDATE public.products p SET status = 'published'
WHERE p.slug IN ('forge-gym-template', 'meadow-school-template', 'tend-clinic-template', 'crumb-cafe-template')
  AND EXISTS (
    SELECT 1 FROM public.product_versions v
    JOIN storage.objects o ON o.bucket_id = 'product-files' AND o.name = v.file_path
    WHERE v.product_id = p.id AND v.is_latest);

-- The bundle goes on sale only when all of its parts are.
UPDATE public.products b SET status = 'published'
WHERE b.slug = 'local-business-bundle' AND cardinality(b.bundle_product_ids) = 3
  AND NOT EXISTS (
    SELECT 1 FROM public.products p
    WHERE p.id = ANY (b.bundle_product_ids) AND p.status <> 'published');

COMMIT;

-- VERIFY. Expected: 5 rows, all 'published'. A row that is still
-- 'draft' has no file at the path above.
SELECT slug, status FROM public.products
WHERE slug LIKE '%-template' OR slug = 'local-business-bundle' ORDER BY slug;
