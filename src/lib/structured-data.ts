import { siteConfig } from '@/data/site-config';
import { getWhatsAppUrl } from '@/lib/whatsapp';

export function getPersonJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    url: siteConfig.url,
    image: `${siteConfig.url}${siteConfig.images.profile}`,
    description: siteConfig.description,
    sameAs: [siteConfig.social.linkedin, siteConfig.social.github],
    knowsAbout: [
      'React',
      'Next.js',
      'TypeScript',
      'Frontend Architecture',
      'Web Performance',
      'React Native',
    ],
  };
}

export function getWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: siteConfig.language,
    publisher: {
      '@type': 'Person',
      name: siteConfig.name,
    },
  };
}

export function getProfessionalServiceJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `${siteConfig.name} — Desenvolvimento Frontend`,
    url: siteConfig.url,
    description: siteConfig.description,
    image: `${siteConfig.url}${siteConfig.images.profile}`,
    areaServed: ['BR', 'Worldwide'],
    availableLanguage: ['Portuguese', 'English'],
    telephone: `+${siteConfig.contact.whatsapp}`,
    sameAs: [siteConfig.social.linkedin, siteConfig.social.github],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      url: getWhatsAppUrl(),
      availableLanguage: ['Portuguese', 'English'],
    },
  };
}

export function getStructuredData() {
  return [getPersonJsonLd(), getWebSiteJsonLd(), getProfessionalServiceJsonLd()];
}
