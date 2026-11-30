import { siteConfig } from '@/data/site-config';
import { getDictionary, type Locale } from '@/i18n';
import { localeSettings } from '@/i18n/config';
import { getWhatsAppUrl } from '@/lib/whatsapp';

export function getStructuredData(locale: Locale) {
  const dict = getDictionary(locale);
  const { htmlLang, path } = localeSettings[locale];
  const pageUrl = `${siteConfig.url}${path}`;
  const image = `${siteConfig.url}${siteConfig.images.profile}`;
  const sameAs = [siteConfig.social.linkedin, siteConfig.social.github];

  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: siteConfig.name,
    jobTitle: dict.meta.role,
    url: pageUrl,
    image,
    description: dict.meta.description,
    sameAs,
    knowsLanguage: ['pt-BR', 'en'],
    knowsAbout: [
      'React',
      'Next.js',
      'TypeScript',
      'React Native',
      'Node.js',
      'NestJS',
      'Frontend Architecture',
      'Design Systems',
      'Web Performance',
    ],
  };

  const website = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: pageUrl,
    description: dict.meta.description,
    inLanguage: htmlLang,
    publisher: { '@type': 'Person', name: siteConfig.name },
  };

  const service = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: `${siteConfig.name} — ${dict.meta.role}`,
    url: pageUrl,
    description: dict.meta.description,
    image,
    areaServed: ['BR', 'Worldwide'],
    availableLanguage: ['Portuguese', 'English'],
    telephone: `+${siteConfig.contact.whatsapp}`,
    sameAs,
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      url: getWhatsAppUrl(dict.contact.whatsappMessage),
      availableLanguage: ['Portuguese', 'English'],
    },
  };

  return [person, website, service];
}
