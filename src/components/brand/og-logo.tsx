import { BRAND_HEX } from '@/lib/brand';
import MARK from '@/lib/brand-mark.json';

/** The logo for next/og images, which cannot use CSS variables or the <Logo /> component. */
export function OgLogo({ size = 64 }: { size?: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: size / 4 }}>
      <svg width={size} height={(size * MARK.height) / MARK.width} viewBox={`${MARK.x} ${MARK.y} ${MARK.width} ${MARK.height}`}>
        <path d={MARK.full.body} fill={BRAND_HEX.fern} />
        <path d={MARK.full.arrow} fill={BRAND_HEX.lime} />
      </svg>
      <div style={{ display: 'flex', color: BRAND_HEX.cream, fontSize: size * 0.56, fontWeight: 800 }}>
        wefik<span style={{ color: BRAND_HEX.lime }}>.world</span>
      </div>
    </div>
  );
}
