import type { Metadata } from 'next';
import { BrandAssetsView } from '@/components/brand/brand-assets-view';
import { PageHeader } from '@/components/layout/page-header';
import { Button } from '@/components/ui/button';
import { ALL_ASSETS, BRAND_KIT, ICON_PACK } from '@/lib/brand';
import { Download } from 'lucide-react';

const SITE = 'https://www.wefik.world';
const URL = `${SITE}/brand-assets`;
const TITLE = 'Brand Assets: Logos, Icons & Colours';
const DESCRIPTION =
  'Download the official WEFIK World logos, app icons and banners as SVG or PNG, and copy the brand colours. For press, partners and anyone writing about us.';
const BANNER = { url: '/brand/wefik-world-banner-1200x630-dark.png', width: 1200, height: 630, alt: 'WEFIK World banner with the logo' };

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: { type: 'website', url: URL, siteName: 'WEFIK World', title: TITLE, description: DESCRIPTION, images: [BANNER] },
  twitter: { card: 'summary_large_image', title: TITLE, description: DESCRIPTION, images: [BANNER.url] },
};

// Lets image search show who owns each logo and where its terms are
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ImageGallery',
  name: 'WEFIK World brand assets',
  description: DESCRIPTION,
  url: URL,
  associatedMedia: ALL_ASSETS.map((asset) => ({
    '@type': 'ImageObject',
    '@id': `${URL}#${asset.id}`,
    name: `WEFIK World: ${asset.name}`,
    caption: asset.alt,
    contentUrl: `${SITE}${asset.preview}`,
    encodingFormat: asset.preview.endsWith('.svg') ? 'image/svg+xml' : 'image/png',
    license: URL,
    acquireLicensePage: URL,
    creditText: 'WEFIK',
    creator: { '@id': 'https://www.wefik.in/#organization' },
    copyrightNotice: '© WEFIK INTERNATIONAL LTD',
  })),
};

export default function BrandAssetsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <PageHeader
        kicker="Brand"
        title="Brand assets"
        lead="Every official WEFIK World logo, icon, colour and banner, ready to download or copy. For press, partners and anyone writing about us."
        actions={
          <>
            <Button asChild variant="primary" size="lg">
              <a href={BRAND_KIT} download>
                <Download aria-hidden="true" />
                Download the full kit
              </a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href={ICON_PACK} download>
                App icon pack
              </a>
            </Button>
          </>
        }
      />
      <BrandAssetsView />
    </>
  );
}
