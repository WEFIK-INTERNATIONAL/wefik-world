import type { ProductData } from './fallback-products';
import { LIVE_CATALOG, STAGE_LABEL, getCatalogProduct, type WefikProduct } from './wefik-catalog';

const CATALOG_ID_PREFIX = 'catalog:';

/** Products that live only in the catalogue file have no database row to buy, claim or review. */
export function isCatalogOnly(product: Pick<ProductData, 'id'>): boolean {
  return product.id.startsWith(CATALOG_ID_PREFIX);
}

/**
 * Whether this shop hands out the files. Only these products use the cart, free
 * claims, license keys and dashboard downloads. A plugin on WordPress.org or an
 * app with its own download page does not.
 */
export function isStoreDelivered(product: Pick<ProductData, 'id' | 'slug'>): boolean {
  if (isCatalogOnly(product)) return false;
  const entry = getCatalogProduct(product.slug);
  return entry ? entry.delivery === 'store' : true;
}

function catalogFields(product: WefikProduct) {
  const showsPrice = product.stage === 'live' && product.price !== 'unlisted';
  return {
    title: product.name,
    tagline: product.tagline,
    thumbnail_url: product.shots[0]?.src ?? '',
    gallery_urls: product.shots.slice(1).map((s) => s.src),
    demo_url: product.demoUrl,
    tech_stack: product.platforms,
    logo_url: product.logo,
    price_label: showsPrice ? undefined : STAGE_LABEL[product.stage],
    footer_label: product.action.note,
    action_label: product.action.verb,
  };
}

export function catalogToProductData(product: WefikProduct): ProductData {
  const isLive = product.stage === 'live';
  const isPaid = product.price === 'paid';
  return {
    ...catalogFields(product),
    // Without a database row there is nothing to charge for yet
    ...(isLive && isPaid ? { footer_label: 'On sale soon', action_label: product.demoUrl ? 'Preview' : 'View', on_sale: false } : {}),
    id: `${CATALOG_ID_PREFIX}${product.slug}`,
    slug: product.slug,
    description: `${product.problem}\n\n${product.approach}`,
    price_inr: product.priceInr ?? 0,
    is_free: isLive && product.price === 'free',
    is_featured: false,
    is_bundle: Boolean(product.includes),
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
    const fields = catalogFields(entry);
    // A price set in the database replaces "Live" and turns the product into something to buy
    return row.is_free ? { ...row, ...fields } : { ...row, ...fields, price_label: undefined, action_label: 'Buy' };
  });

  const merged = [...fromCatalog, ...dbProducts.filter((p) => !catalogSlugs.has(p.slug))].filter(
    (p) =>
      (!filter.featuredOnly || p.is_featured) &&
      (filter.isFree === undefined || p.is_free === filter.isFree) &&
      (filter.isBundle === undefined || p.is_bundle === filter.isBundle)
  );
  return filter.limit ? merged.slice(0, filter.limit) : merged;
}
