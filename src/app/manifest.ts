import { siteConfig } from '@/data/site-config';
import { pt } from '@/i18n/pt';
import { assetPath, basePath } from '@/lib/paths';
import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: pt.meta.description,
    start_url: `${basePath}/`,
    display: 'standalone',
    background_color: '#090909',
    theme_color: '#090909',
    lang: 'pt-BR',
    icons: [
      {
        src: assetPath(siteConfig.images.icon),
        sizes: '192x192',
        type: 'image/webp',
      },
      {
        src: assetPath(siteConfig.images.apple),
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
