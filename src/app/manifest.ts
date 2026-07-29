import { siteConfig } from '@/data/site-config';
import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName,
    description: siteConfig.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#090909',
    theme_color: '#090909',
    lang: siteConfig.language,
    icons: [
      {
        src: siteConfig.images.icon,
        sizes: '192x192',
        type: 'image/webp',
      },
      {
        src: siteConfig.images.apple,
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  };
}
