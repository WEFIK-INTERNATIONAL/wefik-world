/**
 * The WEFIK World brand kit: what /brand-assets shows, the web manifest's colours and
 * the image data for search engines. The files themselves are drawn by
 * scripts/generate-brand-assets.mjs.
 */
import { WEFIK_CATALOG } from '@/lib/data/wefik-catalog';

/** Fixed values, for places CSS variables cannot reach: the manifest, meta tags and social images. */
export const BRAND_HEX = {
  lime: '#A3E635',
  green: '#3F6212',
  ink: '#191817',
  night: '#151413',
  forest: '#2C6029',
  leaf: '#88D006',
  fern: '#4FA548',
  cream: '#FBF8F3',
} as const;

export const BRAND_KIT = '/brand/wefik-world-brand-kit.zip';
export const ICON_PACK = '/brand/wefik-world-icons.zip';

export type AssetTone = 'light' | 'dark';

export interface BrandAsset {
  id: string;
  name: string;
  use: string;
  alt: string;
  preview: string;
  /** Background the artwork is made for; `opaque` art brings its own. */
  tone: AssetTone;
  opaque?: boolean;
  width: number;
  height: number;
  files: { label: string; href: string }[];
}

export interface BrandAssetGroup {
  id: string;
  title: string;
  note: string;
  assets: BrandAsset[];
}

const FILE = '/brand/wefik-world-';
const both = (name: string) => [
  { label: 'SVG', href: `${FILE}${name}.svg` },
  { label: 'PNG', href: `${FILE}${name}.png` },
];

export const ASSET_GROUPS: BrandAssetGroup[] = [
  {
    id: 'logo',
    title: 'Primary logo',
    note: 'The mark and the name together. Use this wherever there is room.',
    assets: [
      {
        id: 'logo-dark', name: 'Horizontal, dark', use: 'For light backgrounds', tone: 'light', width: 915, height: 168,
        alt: 'WEFIK World logo: a W of dark green blocks with a lime arrow at its corner, beside the name wefik.world',
        preview: `${FILE}logo-horizontal-dark.svg`, files: both('logo-horizontal-dark'),
      },
      {
        id: 'logo-light', name: 'Horizontal, light', use: 'For dark backgrounds', tone: 'dark', width: 915, height: 168,
        alt: 'WEFIK World logo: a W of green blocks with a lime arrow at its corner, beside the name wefik.world in cream and lime',
        preview: `${FILE}logo-horizontal-light.svg`, files: both('logo-horizontal-light'),
      },
      {
        id: 'logo-stacked-dark', name: 'Stacked, dark', use: 'Narrow or square spaces', tone: 'light', width: 664, height: 362,
        alt: 'WEFIK World logo stacked, with the W and arrow above the name, for light backgrounds',
        preview: `${FILE}logo-stacked-dark.svg`, files: both('logo-stacked-dark'),
      },
      {
        id: 'logo-stacked-light', name: 'Stacked, light', use: 'Narrow spaces on dark', tone: 'dark', width: 664, height: 362,
        alt: 'WEFIK World logo stacked, with the W and arrow above the name, for dark backgrounds',
        preview: `${FILE}logo-stacked-light.svg`, files: both('logo-stacked-light'),
      },
    ],
  },
  {
    id: 'mark',
    title: 'The mark',
    note: 'The W with the corner arrow, for avatars, app icons and places too small for the full logo.',
    assets: [
      {
        id: 'mark-dark', name: 'Mark, original', use: 'The default, for light backgrounds', tone: 'light', width: 770, height: 560,
        alt: 'WEFIK World mark: a W of dark green blocks with a lime arrow rising from its corner', preview: `${FILE}mark-dark.svg`, files: both('mark-dark'),
      },
      {
        id: 'mark-light', name: 'Mark, light', use: 'For dark backgrounds', tone: 'dark', width: 770, height: 560,
        alt: 'WEFIK World mark in brighter greens for dark backgrounds', preview: `${FILE}mark-light.svg`, files: both('mark-light'),
      },
      {
        id: 'mark-black', name: 'Mark, black', use: 'One colour, on light', tone: 'light', width: 770, height: 560,
        alt: 'WEFIK World mark in black', preview: `${FILE}mark-black.svg`, files: both('mark-black'),
      },
      {
        id: 'mark-white', name: 'Mark, white', use: 'One colour, on dark', tone: 'dark', width: 770, height: 560,
        alt: 'WEFIK World mark in white', preview: `${FILE}mark-white.svg`, files: both('mark-white'),
      },
    ],
  },
  {
    id: 'wordmark',
    title: 'Wordmark',
    note: 'The name alone, converted to outlines so it needs no font.',
    assets: [
      {
        id: 'wordmark-dark', name: 'Wordmark, dark', use: 'For light backgrounds', tone: 'light', width: 1101, height: 168,
        alt: 'The name wefik.world in black and green', preview: `${FILE}wordmark-dark.svg`, files: both('wordmark-dark'),
      },
      {
        id: 'wordmark-light', name: 'Wordmark, light', use: 'For dark backgrounds', tone: 'dark', width: 1101, height: 168,
        alt: 'The name wefik.world in cream and lime', preview: `${FILE}wordmark-light.svg`, files: both('wordmark-light'),
      },
    ],
  },
  {
    id: 'app-icon',
    title: 'App icon',
    note: 'The mark on a cream tile. It keeps its shape on any background.',
    assets: [
      {
        id: 'app-icon-light', name: 'App icon', use: 'App stores, favicons and avatars', tone: 'light', width: 512, height: 512,
        alt: 'WEFIK World app icon: the green W and lime arrow on a cream rounded tile',
        preview: `${FILE}app-icon.svg`, files: [...both('app-icon'), { label: 'ICO', href: `${FILE}favicon.ico` }],
      },
      {
        id: 'app-icon-dark', name: 'App icon on dark', use: 'The same file, shown on a dark background', tone: 'dark', width: 512, height: 512,
        alt: 'WEFIK World app icon on a dark background', preview: `${FILE}app-icon.svg`, files: both('app-icon'),
      },
    ],
  },
  {
    id: 'banners',
    title: 'Banners and social images',
    note: 'Covers at the sizes each platform asks for.',
    assets: [
      ...(['dark', 'lime', 'light'] as const).map((look): BrandAsset => ({
        id: `banner-${look}`, name: `Banner, ${look}`, use: '1200 × 630. Link previews and slides', tone: look === 'dark' ? 'dark' : 'light',
        opaque: true, width: 1200, height: 630,
        alt: `WEFIK World banner with the logo and the line WordPress plugins, apps and developer tools, on ${look === 'lime' ? 'lime' : `a ${look} background`}`,
        preview: `${FILE}banner-1200x630-${look}.png`, files: [{ label: 'PNG', href: `${FILE}banner-1200x630-${look}.png` }],
      })),
      {
        id: 'header', name: 'Social header', use: '1500 × 500. X and LinkedIn covers', tone: 'dark', opaque: true, width: 1500, height: 500,
        alt: 'WEFIK World social header with the logo centred on a dark background',
        preview: `${FILE}header-1500x500.png`, files: [{ label: 'PNG', href: `${FILE}header-1500x500.png` }],
      },
      {
        id: 'play-feature', name: 'Google Play feature graphic', use: '1024 × 500. Android app listing', tone: 'light', opaque: true, width: 1024, height: 500,
        alt: 'WEFIK World feature graphic with the logo on lime',
        preview: `${FILE}play-feature-1024x500.png`, files: [{ label: 'PNG', href: `${FILE}play-feature-1024x500.png` }],
      },
      {
        id: 'profile', name: 'Profile picture', use: '1080 × 1080. Safe to crop to a circle', tone: 'dark', opaque: true, width: 1080, height: 1080,
        alt: 'WEFIK World profile picture: the green W and lime arrow on a dark background',
        preview: `${FILE}profile-1080x1080.png`, files: [{ label: 'PNG', href: `${FILE}profile-1080x1080.png` }],
      },
    ],
  },
];

export const ALL_ASSETS = ASSET_GROUPS.flatMap((g) => g.assets);

/** Marks of the products themselves, from the catalogue. Two products can share one mark. */
export const PRODUCT_LOGOS = WEFIK_CATALOG.filter((p) => p.logo && p.category.slug !== 'html-templates')
  .filter((p, i, all) => all.findIndex((other) => other.logo === p.logo) === i)
  .map((p) => ({ slug: p.slug, name: p.name, href: p.logo as string }));

export const BRAND_COLOURS = [
  { id: 'lime', name: 'WEFIK Lime', role: 'Main buttons and accent panels', hex: BRAND_HEX.lime },
  { id: 'leaf', name: 'Leaf', role: 'The arrow in the logo', hex: BRAND_HEX.leaf },
  { id: 'forest', name: 'Forest', role: 'The blocks in the logo', hex: BRAND_HEX.forest },
  { id: 'green', name: 'Deep Green', role: 'Links and accents on light backgrounds', hex: BRAND_HEX.green },
  { id: 'night', name: 'Night', role: 'Dark background', hex: BRAND_HEX.night },
  { id: 'cream', name: 'Cream', role: 'Light background, and text on dark', hex: BRAND_HEX.cream },
].map((c) => ({ ...c, ...colourCodes(c.hex) }));

/** RGB, HSL and an uncalibrated CMYK conversion of a hex colour. */
export function colourCodes(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
  const [rn, gn, bn] = [r / 255, g / 255, b / 255];
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const d = max - min;
  const l = (max + min) / 2;
  const s = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1));
  const h = d === 0 ? 0 : max === rn ? ((gn - bn) / d + 6) % 6 : max === gn ? (bn - rn) / d + 2 : (rn - gn) / d + 4;
  const pct = (v: number) => Math.round(v * 100);
  const ink = (v: number) => (max === 0 ? 0 : pct((max - v) / max));
  return {
    rgb: `rgb(${r}, ${g}, ${b})`,
    hsl: `hsl(${Math.round(h * 60)}, ${pct(s)}%, ${pct(l)}%)`,
    cmyk: `${ink(rn)}, ${ink(gn)}, ${ink(bn)}, ${pct(1 - max)}`,
    /** Text colour that reads on this swatch. */
    onDark: 0.299 * r + 0.587 * g + 0.114 * b < 140,
  };
}

export const TYPEFACES = [
  {
    id: 'geist', name: 'Geist', role: 'Headings and body text', mono: false,
    note: 'Medium (500) for headings with −0.035em tracking. Regular (400) for body text.',
    sample: 'Built for client work',
    css: "font-family: 'Geist', system-ui, sans-serif;", href: 'https://fonts.google.com/specimen/Geist',
  },
  {
    id: 'jetbrains-mono', name: 'JetBrains Mono', role: 'Code, prices and labels', mono: true,
    note: 'Regular (400) and Medium (500).',
    sample: '₹999 npm run dev',
    css: "font-family: 'JetBrains Mono', ui-monospace, monospace;", href: 'https://fonts.google.com/specimen/JetBrains+Mono',
  },
];

export const BRAND_RULES = {
  do: [
    'Use the SVG where you can. It stays sharp at every size.',
    'Leave clear space around the logo of at least half the height of the mark.',
    'Keep the full logo at least 24px tall on screen, or 8mm in print.',
    'Use dark artwork on light backgrounds and light artwork on dark ones.',
    'Write the name as WEFIK World. The web address is wefik.world, in lowercase.',
  ],
  dont: [
    'Recolour the logo, or add a gradient, shadow, outline or glow.',
    'Stretch, squash or rotate it.',
    'Put the original dark green mark on black. Use the light version there.',
    'Set the name again in another font.',
    'Use the logo to suggest that WEFIK endorses you or partners with you, unless we have agreed in writing.',
  ],
};
