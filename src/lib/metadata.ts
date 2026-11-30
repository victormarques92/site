import { siteConfig } from '@/data/site-config';
import { getDictionary, type Locale } from '@/i18n';
import { localeSettings, otherLocale } from '@/i18n/config';
import { assetPath } from '@/lib/paths';
import type { Metadata } from 'next';

export function createSiteMetadata(locale: Locale): Metadata {
  const dict = getDictionary(locale);
  const { path, ogLocale } = localeSettings[locale];
  const { title, description } = dict.meta;

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: title,
      template: `%s | ${siteConfig.name}`,
    },
    description,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    creator: siteConfig.name,
    keywords: [...dict.meta.keywords],
    alternates: {
      canonical: path,
      languages: {
        'pt-BR': localeSettings.pt.path,
        en: localeSettings.en.path,
        'x-default': localeSettings.pt.path,
      },
    },
    openGraph: {
      title,
      description,
      url: path,
      siteName: siteConfig.name,
      locale: ogLocale,
      alternateLocale: [localeSettings[otherLocale(locale)].ogLocale],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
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
