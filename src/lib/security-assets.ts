import { WEFIK_CATALOG } from '@/lib/data/wefik-catalog';

/** Everything a security report can be about, in the order the form shows it. Server-side only. */
export const AFFECTED_ASSETS: { value: string; label: string }[] = [
  { value: 'marketplace', label: 'Wefik World marketplace (wefik.world)' },
  { value: 'account', label: 'Accounts, checkout or licences' },
  ...WEFIK_CATALOG.filter((p) => p.stage === 'live').map((p) => ({ value: p.slug, label: p.name })),
  { value: 'other', label: 'Something else run by WEFIK' },
];

export const isKnownAsset = (v: string) => AFFECTED_ASSETS.some((a) => a.value === v);
