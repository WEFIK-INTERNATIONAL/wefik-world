import { getProducts } from '@/lib/data/products';
import { catalogToProductData } from '@/lib/data/catalog-products';
import { UPCOMING_CATALOG } from '@/lib/data/wefik-catalog';
import { MarketplaceClientView } from '@/components/marketplace/marketplace-client-view';

export const revalidate = 3600;

export const metadata = {
  title: 'Marketplace: Plugins, Apps & Extensions',
  description:
    'Browse every WEFIK product: WordPress plugins, browser extensions, desktop apps and business tools, with real screenshots and links.',
  alternates: {
    canonical: 'https://www.wefik.world/marketplace',
  },
};

export default async function MarketplacePage() {
  const allProducts = await getProducts();
  const upcoming = UPCOMING_CATALOG.map(catalogToProductData);

  const itemListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'WEFIK World marketplace',
    url: 'https://www.wefik.world/marketplace',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: allProducts.map((p, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: p.title,
        url: `https://www.wefik.world/products/${p.slug}`,
      })),
    },
  };

  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }} />
    <MarketplaceClientView initialProducts={allProducts} upcomingProducts={upcoming} />
    </>
  );
}
