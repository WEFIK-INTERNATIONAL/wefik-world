import { Metadata } from 'next';
import { getProducts } from '@/lib/data/products';
import { CATEGORY_HUBS } from '@/lib/seo/programmatic-data';
import { getPageMetadata } from '@/lib/seo/programmatic-pages';
import { ProgrammaticPageView } from '@/components/seo/programmatic-page-view';

const data = CATEGORY_HUBS['wordpress-themes'];

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  return getPageMetadata(data, '/wordpress-themes', await getProducts());
}

export default async function WordPressThemesHub() {
  const products = await getProducts();
  return (
    <ProgrammaticPageView
      data={data}
      products={products}
      canonicalUrl="https://www.wefik.world/wordpress-themes"
      categoryLabel="WordPress Themes"
    />
  );
}
