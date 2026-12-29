import type { Metadata } from 'next';
import type { ProductData } from '@/lib/data/products';
import {
  ALTERNATIVES_PAGES,
  CATEGORY_HUBS,
  COLLECTIONS_PAGES,
  FREE_HUBS,
  USE_CASE_PAGES,
  type ProgrammaticPageData,
} from './programmatic-data';

export const SITE_URL = 'https://www.wefik.world';

const WHOLE_CATEGORY_PAGES = new Set<ProgrammaticPageData>([
  ...Object.values(CATEGORY_HUBS),
  ...Object.values(FREE_HUBS),
]);

/**
 * The real products a landing page is about. Hubs cover a whole category; a
 * narrower page ("plugins for speed") counts only the products it names, so it
 * can never fill itself with unrelated ones.
 */
export function getPageProducts(data: ProgrammaticPageData, products: ProductData[]): ProductData[] {
  if (data.productSlugs) {
    return data.productSlugs.flatMap((slug) => products.find((p) => p.slug === slug) ?? []);
  }
  if (!WHOLE_CATEGORY_PAGES.has(data)) return [];
  return products.filter((p) => {
    const category = p.category?.slug ?? '';
    const inCategory =
      category === data.targetCategory || (data.targetCategory === 'plugins' && category.includes('plugin'));
    return inCategory && (!data.freeOnly || p.is_free);
  });
}

/** Pages with nothing to show stay reachable but ask search engines not to index them. */
export function getPageMetadata(data: ProgrammaticPageData, path: string, products: ProductData[]): Metadata {
  const isEmpty = getPageProducts(data, products).length === 0;
  return {
    title: data.title,
    description: data.metaDescription ?? `${data.title}: nothing published here yet. See every WEFIK product in the marketplace.`,
    alternates: { canonical: `${SITE_URL}${path}` },
    ...(isEmpty ? { robots: { index: false, follow: true } } : {}),
  };
}

const PAGES: [string, ProgrammaticPageData][] = [
  ...Object.values(CATEGORY_HUBS).map((d): [string, ProgrammaticPageData] => [`/${d.slug}`, d]),
  ...Object.entries(USE_CASE_PAGES).map(([key, d]): [string, ProgrammaticPageData] => [
    `/${key.slice(0, -d.slug.length - 1)}/${d.slug}`,
    d,
  ]),
  ...Object.entries(ALTERNATIVES_PAGES).map(([key, d]): [string, ProgrammaticPageData] => [`/alternatives/${key}`, d]),
  ...Object.values(FREE_HUBS).map((d): [string, ProgrammaticPageData] => [`/free/${d.slug}`, d]),
  ...Object.entries(COLLECTIONS_PAGES).map(([key, d]): [string, ProgrammaticPageData] => [`/collections/${key}`, d]),
];

/** Landing-page paths that belong in the sitemap right now. */
export function getIndexablePagePaths(products: ProductData[]): string[] {
  return PAGES.filter(([, data]) => getPageProducts(data, products).length > 0).map(([path]) => path);
}
