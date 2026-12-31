import { NextResponse } from 'next/server';
import { getProducts } from '@/lib/data/products';

export const revalidate = 3600;

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://www.wefik.world';
  // Real last content edit date for static core pages
  const staticLastmod = '2026-12-30T00:00:00.000Z';
  const legalLastmod = '2026-09-22T00:00:00.000Z';

  const hasBundles = (await getProducts()).some((p) => p.is_bundle);

  // Category hubs are listed in sitemap-programmatic.xml while they have products
  // Sane priority & changefreq per Part B2
  const staticRoutes = [
    { loc: `${baseUrl}`, priority: '1.0', changefreq: 'daily', lastmod: staticLastmod },
    { loc: `${baseUrl}/marketplace`, priority: '0.9', changefreq: 'daily', lastmod: staticLastmod },
    ...(hasBundles
      ? [{ loc: `${baseUrl}/bundles`, priority: '0.8', changefreq: 'weekly', lastmod: staticLastmod }]
      : []),
    { loc: `${baseUrl}/freebies`, priority: '0.8', changefreq: 'weekly', lastmod: staticLastmod },
    { loc: `${baseUrl}/pricing`, priority: '0.9', changefreq: 'weekly', lastmod: staticLastmod },
    { loc: `${baseUrl}/about`, priority: '0.7', changefreq: 'monthly', lastmod: staticLastmod },
    { loc: `${baseUrl}/contact`, priority: '0.7', changefreq: 'monthly', lastmod: staticLastmod },
    { loc: `${baseUrl}/faqs`, priority: '0.7', changefreq: 'weekly', lastmod: staticLastmod },
    { loc: `${baseUrl}/brand-assets`, priority: '0.5', changefreq: 'monthly', lastmod: staticLastmod },
    // Legal & Policy Pages (sane lower priority, single /delivery, no /status)
    { loc: `${baseUrl}/terms`, priority: '0.4', changefreq: 'yearly', lastmod: legalLastmod },
    { loc: `${baseUrl}/privacy`, priority: '0.4', changefreq: 'yearly', lastmod: legalLastmod },
    { loc: `${baseUrl}/refunds`, priority: '0.4', changefreq: 'yearly', lastmod: legalLastmod },
    { loc: `${baseUrl}/license`, priority: '0.4', changefreq: 'yearly', lastmod: legalLastmod },
    { loc: `${baseUrl}/cookies`, priority: '0.4', changefreq: 'yearly', lastmod: legalLastmod },
    { loc: `${baseUrl}/membership-terms`, priority: '0.4', changefreq: 'yearly', lastmod: legalLastmod },
    { loc: `${baseUrl}/delivery`, priority: '0.4', changefreq: 'yearly', lastmod: legalLastmod },
    { loc: `${baseUrl}/security`, priority: '0.4', changefreq: 'yearly', lastmod: legalLastmod },
    { loc: `${baseUrl}/ai-instructions`, priority: '0.5', changefreq: 'monthly', lastmod: staticLastmod },
  ];

  const urlTags = staticRoutes
    .map(
      (r) => `  <url>
    <loc>${r.loc}</loc>
    <lastmod>${r.lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlTags}
</urlset>`;

  return new NextResponse(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}
