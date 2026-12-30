import type { MetadataRoute } from 'next';
import { BRAND_HEX } from '@/lib/brand';

const ICON_SIZES = [48, 72, 96, 128, 144, 152, 192, 256, 384, 512];

const shortcut = (name: string, url: string, icon: string) => ({
  name,
  url,
  icons: [{ src: `/icons/shortcut-${icon}.png`, sizes: '96x96', type: 'image/png' }],
});

/** Makes the site installable, and is what the Android app (TWA) reads its icons from. See android/README.md. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: '/',
    name: 'WEFIK World',
    short_name: 'WEFIK World',
    description: 'WordPress plugins, website templates, browser extensions, desktop apps and business tools, built by the WEFIK team.',
    lang: 'en-IN',
    dir: 'ltr',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: BRAND_HEX.night,
    theme_color: BRAND_HEX.night,
    categories: ['shopping', 'productivity', 'developer tools'],
    icons: [
      ...ICON_SIZES.map((size) => ({ src: `/icons/icon-${size}.png`, sizes: `${size}x${size}`, type: 'image/png', purpose: 'any' as const })),
      ...(['maskable', 'monochrome'] as const).flatMap((purpose) =>
        [192, 512].map((size) => ({ src: `/icons/${purpose}-${size}.png`, sizes: `${size}x${size}`, type: 'image/png', purpose }))
      ),
    ],
    shortcuts: [
      shortcut('Marketplace', '/marketplace', 'marketplace'),
      shortcut('Website templates', '/html-templates', 'templates'),
      shortcut('Free downloads', '/freebies', 'freebies'),
      shortcut('My library', '/account/library', 'library'),
    ],
  };
}
