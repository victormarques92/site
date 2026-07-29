import { siteConfig } from '@/data/site-config';
import { assetPath } from '@/lib/paths';
import type { Metadata } from 'next';

const title = `${siteConfig.name} | ${siteConfig.role}`;

export function createSiteMetadata(): Metadata {
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: title,
      template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    keywords: [
      'desenvolvedor frontend',
      'Next.js',
      'React',
      'TypeScript',
      'consultoria frontend',
      'Victor Marques',
      'desenvolvimento web',
    ],
    alternates: {
      canonical: '/',
    },
    openGraph: {
      title,
      description: siteConfig.description,
      url: '/',
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: 'website',
      images: [
        {
          url: assetPath('/opengraph-image'),
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} — ${siteConfig.role}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: siteConfig.description,
      images: [assetPath('/opengraph-image')],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    icons: {
      icon: [{ url: assetPath(siteConfig.images.icon), type: 'image/webp' }],
      apple: [{ url: assetPath(siteConfig.images.apple) }],
    },
  };
}
