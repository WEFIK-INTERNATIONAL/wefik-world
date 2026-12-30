import { BRAND_HEX } from '@/lib/brand';

/** The logo for next/og images, which cannot use CSS variables or the <Logo /> component. */
export function OgLogo({ size = 64 }: { size?: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: size / 4 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: size,
          height: size,
          borderRadius: size * 0.24,
          background: BRAND_HEX.tile,
          border: `1px solid ${BRAND_HEX.lime}`,
        }}
      >
        <svg width={size * 0.66} height={size * 0.66} viewBox="0 0 24 24" fill="none">
          <path d="M4 6L8 18L12 9L16 18L20 6" stroke={BRAND_HEX.lime} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="12" cy="5" r="1.5" fill={BRAND_HEX.lime} />
        </svg>
      </div>
      <div style={{ display: 'flex', color: BRAND_HEX.cream, fontSize: size * 0.6, fontWeight: 800 }}>
        wefik<span style={{ color: BRAND_HEX.lime }}>.world</span>
      </div>
    </div>
  );
}
