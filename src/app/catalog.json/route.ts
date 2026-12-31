import { CATALOG_CHECKED_AT, STAGE_LABEL, WEFIK_CATALOG } from '@/lib/data/wefik-catalog';

/**
 * Public, read-only feed of every WEFIK product, so wefik.in (and AI tools)
 * can list the same products, status, prices and links as this store.
 * Built from the catalog file only: no accounts, orders or private data.
 */
export const dynamic = 'force-static';

const SITE = 'https://www.wefik.world';
const abs = (href: string) => (href.startsWith('http') ? href : `${SITE}${href}`);

export function GET() {
  const products = WEFIK_CATALOG.map((p) => {
    const links = [
      { label: 'Wefik World page', href: `${SITE}/products/${p.slug}` },
      ...(p.primaryLink ? [p.primaryLink] : []),
      ...p.links,
    ]
      .map((l) => ({ label: l.label, href: abs(l.href) }))
      .filter((l, i, a) => a.findIndex((x) => x.href === l.href) === i);
    return {
      slug: p.slug,
      name: p.name,
      category: p.category.name,
      stage: p.stage,
      status: STAGE_LABEL[p.stage],
      statusNote: p.stageNote,
      price: p.price,
      priceInr: p.price === 'paid' && p.priceInr ? p.priceInr / 100 : null,
      tagline: p.tagline,
      audience: p.audience,
      platforms: p.platforms,
      logo: p.logo ? abs(p.logo) : null,
      page: `${SITE}/products/${p.slug}`,
      links,
    };
  });
  return Response.json(
    { source: SITE, checkedAt: CATALOG_CHECKED_AT, count: products.length, products },
    { headers: { 'Cache-Control': 'public, max-age=3600, s-maxage=86400' } }
  );
}
