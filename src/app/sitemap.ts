import { siteConfig } from '@/data/site-config';
import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date('2026-11-30');
  const languages = {
    'pt-BR': `${siteConfig.url}/`,
    en: `${siteConfig.url}/en/`,
  };

  return [
    {
      url: `${siteConfig.url}/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 1,
      alternates: { languages },
    },
    {
      url: `${siteConfig.url}/en/`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
      alternates: { languages },
    },
  ];
}
