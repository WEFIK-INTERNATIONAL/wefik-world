import { ImageResponse } from 'next/og';
import { BRAND_HEX } from '@/lib/brand';
import { OgLogo } from '@/components/brand/og-logo';
import { getProductBySlug } from '@/lib/data/products';
import { getCatalogProduct } from '@/lib/data/wefik-catalog';
import { catalogToProductData } from '@/lib/data/catalog-products';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const revalidate = 86400;

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const catalogProduct = getCatalogProduct(slug);
  const product = catalogProduct ? catalogToProductData(catalogProduct) : await getProductBySlug(slug);

  const title = product?.title || 'Wefik World Digital Product';
  const tagline = product?.tagline || 'Production-ready code and commercial licensing.';
  const price = product?.price_label
    ? product.price_label.toUpperCase()
    : product?.is_free
    ? 'FREE'
    : `₹${((product?.price_inr || 0) / 100).toLocaleString('en-IN')}`;

  return new ImageResponse(
    (
      <div
        style={{
          background: BRAND_HEX.night,
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'space-between',
          padding: '70px',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
          <OgLogo size={52} />

          <div
            style={{
              background: BRAND_HEX.green,
              color: '#FFFFFF',
              padding: '10px 24px',
              borderRadius: '14px',
              fontSize: '26px',
              fontWeight: 800,
            }}
          >
            {price}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h1
            style={{
              color: '#FFFFFF',
              fontSize: '52px',
              fontWeight: 900,
              lineHeight: 1.15,
              maxWidth: '960px',
              margin: 0,
            }}
          >
            {title}
          </h1>
          <p style={{ color: '#A0AEC0', fontSize: '24px', maxWidth: '850px', margin: 0 }}>
            {tagline}
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '24px',
            color: BRAND_HEX.lime,
            fontSize: '18px',
            fontWeight: 700,
            borderTop: '1px solid #333',
            paddingTop: '20px',
            width: '100%',
          }}
        >
          <span>{[product?.category?.name, ...(product?.tech_stack ?? [])].filter(Boolean).slice(0, 4).join('  •  ')}</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
