import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Metadata } from 'next';
import { getProductBySlug, getProducts } from '@/lib/data/products';
import { WEFIK_CATALOG, getCatalogProduct, type WefikProduct } from '@/lib/data/wefik-catalog';
import type { ProductData } from '@/lib/data/products';
import { catalogToProductData } from '@/lib/data/catalog-products';
import { ProductShowcaseView } from '@/components/marketplace/product-showcase-view';
import type { ProductReview } from '@/components/marketplace/product-reviews';
import { ProductDetailView } from '@/components/marketplace/product-detail-view';
import { ProductCard } from '@/components/marketplace/product-card';
import { PageContainer } from '@/components/layout/page-container';
import { createStaticClient } from '@/lib/supabase/static';

export const revalidate = 3600;

interface ProductPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const products = await getProducts();
  const slugs = new Set([...products.map((p) => p.slug), ...WEFIK_CATALOG.map((p) => p.slug)]);
  return [...slugs].map((slug) => ({ slug }));
}

/** Catalogue pages stand on their own, so a database outage only hides their reviews. */
async function getProductRow(slug: string, catalogProduct?: WefikProduct): Promise<ProductData | null> {
  if (!catalogProduct) return getProductBySlug(slug);
  try {
    return await getProductBySlug(slug);
  } catch {
    return null;
  }
}

async function getApprovedReviews(productId: string): Promise<ProductReview[]> {
  const { data } = await createStaticClient()
    .from('reviews')
    .select('id, rating, review_text, created_at, profile:profiles(full_name)')
    .eq('product_id', productId)
    .eq('is_approved', true)
    .order('created_at', { ascending: false })
    .limit(20);
  return (data ?? []) as unknown as ProductReview[];
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const catalogProduct = getCatalogProduct(slug);
  if (catalogProduct) {
    const title = catalogProduct.seoTitle;
    const description = catalogProduct.seoDescription;
    const url = `https://www.wefik.world/products/${slug}`;
    return {
      title,
      description,
      alternates: { canonical: url },
      openGraph: { title, description, url, type: 'website' },
      twitter: { card: 'summary_large_image', title, description },
    };
  }

  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: 'Product Not Found',
    };
  }

  const categoryName = product.category?.name || (product.is_bundle ? 'Bundle' : 'Digital Product');
  const priceFormatted = product.is_free ? 'Free' : `₹${Math.round(product.price_inr / 100)}`;
  const primaryUseCase = product.primary_use_case || 'Agencies & Professionals';
  const fallbackTitle = `${product.title} – ${categoryName} for ${primaryUseCase}`;
  const fallbackDescription = `${product.tagline || product.title}. Single & unlimited licenses from ${priceFormatted}. Instant download, lifetime updates.`;

  const title = product.seo_title || fallbackTitle;
  const description = product.seo_description || fallbackDescription;
  const canonicalUrl = `https://www.wefik.world/products/${product.slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      images: [{ url: product.thumbnail_url }],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [product.thumbnail_url],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const catalogProduct = getCatalogProduct(slug);
  const row = await getProductRow(slug, catalogProduct);
  const product = row ?? (catalogProduct ? catalogToProductData(catalogProduct) : null);

  if (!product) {
    notFound();
  }

  const title = catalogProduct?.name ?? product.title;
  const category = product.category ?? catalogProduct?.category;

  // Same category first, then anything else
  const others = (await getProducts()).filter((p) => p.slug !== product.slug);
  const relatedProducts = [
    ...others.filter((p) => p.category?.slug === category?.slug),
    ...others.filter((p) => p.category?.slug !== category?.slug),
  ].slice(0, 3);

  const included = (catalogProduct?.includes ?? []).flatMap((includedSlug) => {
    const entry = getCatalogProduct(includedSlug);
    return others.find((p) => p.slug === includedSlug) ?? (entry ? catalogToProductData(entry) : []);
  });

  const initialReviews = row ? await getApprovedReviews(row.id) : [];

  // JSON-LD Schemas
  const imagePaths = catalogProduct
    ? catalogProduct.shots.map((s) => `https://www.wefik.world${s.src}`)
    : [product.thumbnail_url, ...(product.gallery_urls || [])];
  const images = imagePaths.filter(
    (u): u is string => Boolean(u && typeof u === 'string' && u.trim() && !u.includes('placeholder'))
  );
  const hasRealReviews = initialReviews.length > 0 && product.rating_count > 0 && product.rating_avg > 0;

  const hasPublishedPrice = !catalogProduct || Boolean(row) || product.is_free;

  const productJsonLd = {
    '@context': 'https://schema.org/',
    '@type': catalogProduct ? 'SoftwareApplication' : 'Product',
    ...(catalogProduct
      ? { applicationCategory: catalogProduct.category.name, operatingSystem: catalogProduct.platforms.join(', ') }
      : { sku: product.id }),
    name: title,
    ...(images.length > 0 ? { image: images } : {}),
    description: catalogProduct?.tagline ?? product.tagline,
    brand: {
      '@type': 'Brand',
      name: 'Wefik World',
    },
    ...(hasPublishedPrice
      ? {
          offers: {
            '@type': 'Offer',
            url: `https://www.wefik.world/products/${product.slug}`,
            priceCurrency: 'INR',
            price: (product.price_inr / 100).toFixed(2),
            availability: 'https://schema.org/InStock',
          },
        }
      : {}),
    ...(hasRealReviews
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: product.rating_avg.toFixed(1),
            reviewCount: initialReviews.length,
          },
        }
      : {}),
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: 'https://www.wefik.world',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Marketplace',
        item: 'https://www.wefik.world/marketplace',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: title,
        item: `https://www.wefik.world/products/${product.slug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <PageContainer className="py-8 sm:py-12 lg:py-14">
        {/* Single Unified Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-[var(--text-secondary)]">
          <Link href="/" className="hover:text-[var(--text-primary)] transition-colors">Home</Link>
          <span className="text-[var(--border)]">/</span>
          <Link href="/marketplace" className="hover:text-[var(--text-primary)] transition-colors">Marketplace</Link>
          <span className="text-[var(--border)]">/</span>
          {category && (
            <>
              <Link
                href={`/marketplace?category=${category.slug}`}
                className="hover:text-[var(--text-primary)] transition-colors hidden sm:inline"
              >
                {category.name}
              </Link>
              <span className="text-[var(--border)] hidden sm:inline">/</span>
            </>
          )}
          <span className="text-[var(--text-primary)] font-semibold truncate max-w-[200px] sm:max-w-md" title={title}>
            {title}
          </span>
        </nav>

        {/* Product story, or the purchase view for products outside the catalogue */}
        {catalogProduct ? (
          <ProductShowcaseView product={catalogProduct} row={row} reviews={initialReviews} included={included} />
        ) : (
          <ProductDetailView product={product} initialReviews={initialReviews} />
        )}

        {/* Related Products Grid */}
        <div className="mt-20 pt-12 border-t border-border space-y-8">
          <div className="flex items-center justify-between">
            <h2 className="heading-2 text-[var(--text-primary)]">More from WEFIK</h2>
            <Link
              href="/marketplace"
              className="text-[15px] font-semibold text-[var(--brand)] hover:underline"
            >
              All products
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {relatedProducts.map((related) => (
              <ProductCard key={related.id} {...related} />
            ))}
          </div>
        </div>
      </PageContainer>
    </>
  );
}
