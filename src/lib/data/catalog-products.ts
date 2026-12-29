import type { ProductData } from './fallback-products';
import { LIVE_CATALOG, STAGE_LABEL, type WefikProduct } from './wefik-catalog';

const CATALOG_ID_PREFIX = 'catalog:';

/** Products that live only in the catalogue file have no database row to claim, license or review. */
export function isCatalogOnly(product: Pick<ProductData, 'id'>): boolean {
  return product.id.startsWith(CATALOG_ID_PREFIX);
}

function catalogFields(product: WefikProduct) {
  const isFreeAndLive = product.stage === 'live' && product.price === 'free';
  return {
    title: product.name,
    tagline: product.tagline,
    thumbnail_url: product.shots[0]?.src ?? '',
    gallery_urls: product.shots.slice(1).map((s) => s.src),
    tech_stack: product.platforms,
    logo_url: product.logo,
    price_label: isFreeAndLive ? undefined : STAGE_LABEL[product.stage],
    footer_label: isFreeAndLive ? 'Free to use' : product.platforms[0],
  };
}

export function catalogToProductData(product: WefikProduct): ProductData {
  return {
    ...catalogFields(product),
    id: `${CATALOG_ID_PREFIX}${product.slug}`,
    slug: product.slug,
    description: `${product.problem}\n\n${product.approach}`,
    price_inr: 0,
    is_free: product.stage === 'live' && product.price === 'free',
    is_featured: false,
    is_bundle: false,
    rating_avg: 0,
    rating_count: 0,
    download_count: 0,
    category: product.category,
  };
}

interface CatalogFilter {
  featuredOnly?: boolean;
  isFree?: boolean;
  isBundle?: boolean;
  limit?: number;
}

/**
 * Adds every live catalogue product to the database list. The database keeps
 * the id, price, rating and category of the products it has; the catalogue
 * supplies their checked names, copy, logos and screenshots.
 */
export function withCatalog(dbProducts: ProductData[], filter: CatalogFilter = {}): ProductData[] {
  const bySlug = new Map(dbProducts.map((p) => [p.slug, p]));
  const catalogSlugs = new Set(LIVE_CATALOG.map((p) => p.slug));

  const fromCatalog = LIVE_CATALOG.map((entry) => {
    const row = bySlug.get(entry.slug);
    if (!row) return catalogToProductData(entry);
    const { price_label, ...fields } = catalogFields(entry);
    return row.is_free ? { ...row, ...fields, price_label } : { ...row, ...fields, footer_label: undefined };
  });

  const merged = [...fromCatalog, ...dbProducts.filter((p) => !catalogSlugs.has(p.slug))].filter(
    (p) =>
      (!filter.featuredOnly || p.is_featured) &&
      (filter.isFree === undefined || p.is_free === filter.isFree) &&
      (filter.isBundle === undefined || p.is_bundle === filter.isBundle)
  );
  return filter.limit ? merged.slice(0, filter.limit) : merged;
}
