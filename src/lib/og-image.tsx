import { siteConfig } from '@/data/site-config';
import { getDictionary, type Locale } from '@/i18n';
import { ImageResponse } from 'next/og';

export const ogImageSize = { width: 1200, height: 630 };

export function getOgImageAlt(locale: Locale) {
  return `${siteConfig.name} — ${getDictionary(locale).meta.role}`;
}

export function renderOgImage(locale: Locale) {
  const dict = getDictionary(locale);

  return new ImageResponse(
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
        <div style={{ fontSize: 40, color: '#FF8A3D', fontWeight: 600 }}>
          {dict.meta.role}
        </div>
        <div style={{ fontSize: 30, color: '#A1A1AA' }}>
          React · Next.js · React Native · TypeScript
        </div>
      </div>
    </div>,
    { ...ogImageSize }
  );
}
