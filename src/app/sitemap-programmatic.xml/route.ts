import { NextResponse } from 'next/server';
import { getProducts } from '@/lib/data/products';
import { getIndexablePagePaths } from '@/lib/seo/programmatic-pages';

export const revalidate = 3600;

export async function GET() {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://www.wefik.world';
  const now = '2026-12-30T00:00:00.000Z';

  const paths = ['/themeforest-alternative', ...getIndexablePagePaths(await getProducts())];
  const urls = paths.map((path) => ({ loc: `${baseUrl}${path}`, priority: '0.7', changefreq: 'weekly' }));

  const urlTags = urls
    .map(
      (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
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
