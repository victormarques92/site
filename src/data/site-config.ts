/** Dados que não mudam por idioma. Textos ficam em `src/i18n`. */
export const siteConfig = {
  name: 'Victor Marques',
  shortName: 'VM',
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    'https://victormarques92.github.io/site',

  images: {
    profile: '/profile.webp',
    logo: '/logo.webp',
    icon: '/icon-192.webp',
    apple: '/apple-touch-icon.png',
  },

  resume: {
    pt: '/curriculo-victor-marques.pdf',
    en: '/resume-victor-marques-en.pdf',
  },

  contact: {
    whatsapp: '5513996132418',
  },

  social: {
    linkedin: 'https://www.linkedin.com/in/victormarques92',
    github: 'https://github.com/victormarques92',
  },
} as const;

export type SiteConfig = typeof siteConfig;
