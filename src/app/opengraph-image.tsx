import { ImageResponse } from 'next/og';
import { siteConfig } from '@/data/site-config';

export const dynamic = 'force-static';
export const alt = `${siteConfig.name} — ${siteConfig.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          background: '#090909',
          padding: '72px',
        }}
      >
        <div
          style={{
            display: 'flex',
            color: '#FF8A3D',
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
          }}
        >
          {siteConfig.shortName}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.05,
              color: '#F5F5F5',
              letterSpacing: '-0.04em',
              maxWidth: 980,
            }}
          >
            {siteConfig.name}
          </div>
          <div style={{ fontSize: 34, color: '#FF8A3D', fontWeight: 600 }}>
            {siteConfig.role}
          </div>
          <div
            style={{
              fontSize: 26,
              color: '#A1A1AA',
              maxWidth: 900,
              lineHeight: 1.4,
            }}
          >
            {siteConfig.description}
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
