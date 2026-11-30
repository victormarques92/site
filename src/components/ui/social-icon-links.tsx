import { ExternalLink } from '@/components/ui/external-link';
import { siteConfig } from '@/data/site-config';
import type { Dictionary } from '@/i18n';
import { Github, Linkedin } from 'lucide-react';

type SocialIconLinksProps = {
  labels: Dictionary['social'];
  variant?: 'dark' | 'light';
};

export function SocialIconLinks({
  labels,
  variant = 'light',
}: SocialIconLinksProps) {
  const className =
    variant === 'light'
      ? 'focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/25 text-black transition hover:border-black hover:bg-black hover:text-white'
      : 'focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-zinc-200 transition hover:border-orange-400 hover:text-orange-300';

  const links = [
    {
      id: 'linkedin',
      href: siteConfig.social.linkedin,
      label: labels.linkedin,
      Icon: Linkedin,
    },
    {
      id: 'github',
      href: siteConfig.social.github,
      label: labels.github,
      Icon: Github,
    },
  ] as const;

  return (
    <div className="flex items-center gap-3">
      {links.map(({ id, href, label, Icon }) => (
        <ExternalLink
          key={id}
          href={href}
          aria-label={label}
          className={className}
        >
          <Icon size={18} aria-hidden="true" />
        </ExternalLink>
      ))}
    </div>
  );
}
