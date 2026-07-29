export const siteConfig = {
  name: 'Victor Marques',
  shortName: 'VM',
  role: 'Software & Frontend Developer',
  roleFull: 'Desenvolvedor Frontend Sênior e consultor de software',
  description:
    'Desenvolvimento de sites, sistemas e aplicações web com React, Next.js e TypeScript. Projetos sob medida, consultoria frontend e parcerias de desenvolvimento.',
  tagline:
    'Crio sites, sistemas e aplicativos com foco em resultado de negócio, experiência do usuário e excelência técnica.',
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    'https://victormarques92.github.io/site',
  locale: 'pt_BR',
  language: 'pt-BR',

  images: {
    profile: '/profile.webp',
    logo: '/logo.webp',
    icon: '/icon-192.webp',
    apple: '/apple-touch-icon.png',
    og: '/opengraph-image',
  },

  resume: '/curriculo-victor-marques.pdf',

  contact: {
    whatsapp: '5513996132418',
    whatsappMessage:
      'Olá, Victor! Encontrei seu site e gostaria de conversar sobre um projeto.',
  },

  social: {
    linkedin: 'https://www.linkedin.com/in/victormarques92',
    github: 'https://github.com/victormarques92',
  },
} as const;

export type SiteConfig = typeof siteConfig;
