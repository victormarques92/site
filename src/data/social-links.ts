import { siteConfig } from '@/data/site-config';

export type SocialLink = {
  id: 'linkedin' | 'github';
  label: string;
  href: string;
};

export const socialLinks: readonly SocialLink[] = [
  {
    id: 'linkedin',
    label: `Acessar o LinkedIn de ${siteConfig.name}`,
    href: siteConfig.social.linkedin,
  },
  {
    id: 'github',
    label: `Acessar o GitHub de ${siteConfig.name}`,
    href: siteConfig.social.github,
  },
] as const;
