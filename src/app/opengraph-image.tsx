import { ImageResponse } from 'next/og';
import { BRAND_HEX } from '@/lib/brand';
import { OgLogo } from '@/components/brand/og-logo';

export const alt = 'WEFIK World: every product by WEFIK';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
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
          padding: '80px',
          fontFamily: 'sans-serif',
        }}
      >
        <OgLogo size={64} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <span
            style={{
              color: BRAND_HEX.lime,
              fontSize: '20px',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '2px',
            }}
          >
            Built by the WEFIK team
          </span>
          <h1
            style={{
              color: '#FFFFFF',
              fontSize: '60px',
              fontWeight: 900,
              lineHeight: 1.1,
              maxWidth: '900px',
              margin: 0,
            }}
          >
            Plugins, apps and tools from one team
          </h1>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '32px',
            color: '#A0AEC0',
            fontSize: '20px',
            borderTop: '1px solid #333',
            paddingTop: '24px',
            width: '100%',
          }}
        >
          <span>WordPress plugins</span>
          <span>•</span>
          <span>Browser extensions</span>
          <span>•</span>
          <span>Desktop apps</span>
          <span>•</span>
          <span>Business tools</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
