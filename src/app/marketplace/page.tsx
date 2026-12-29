import React, { Suspense } from 'react';
import { getProducts } from '@/lib/data/products';
import { catalogToProductData } from '@/lib/data/catalog-products';
import { UPCOMING_CATALOG } from '@/lib/data/wefik-catalog';
import { MarketplaceClientView } from '@/components/marketplace/marketplace-client-view';

export const revalidate = 3600;

export const metadata = {
  title: 'Marketplace: every product by WEFIK',
  description:
    'Browse every WEFIK product: WordPress plugins, browser extensions, desktop apps and business tools, with real screenshots and links.',
  alternates: {
    canonical: 'https://www.wefik.world/marketplace',
  },
};

export default async function MarketplacePage() {
  const allProducts = await getProducts();
  const upcoming = UPCOMING_CATALOG.map(catalogToProductData);

  return (
    <Suspense fallback={<MarketplaceClientView initialProducts={allProducts} upcomingProducts={upcoming} isFallback />}>
      <MarketplaceClientView initialProducts={allProducts} upcomingProducts={upcoming} />
    </Suspense>
  );
}
