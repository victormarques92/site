import { siteConfig } from '@/data/site-config';
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteConfig.url,
      lastModified: new Date('2026-07-29'),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
