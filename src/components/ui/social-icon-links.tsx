import { socialIcons } from '@/components/ui/icons';
import { ExternalLink } from '@/components/ui/external-link';
import { socialLinks } from '@/data/social-links';

type SocialIconLinksProps = {
  variant?: 'dark' | 'light';
};

export function SocialIconLinks({ variant = 'light' }: SocialIconLinksProps) {
  const className =
    variant === 'light'
      ? 'focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-black/25 text-black transition hover:border-black hover:bg-black hover:text-white'
      : 'focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-zinc-200 transition hover:border-orange-400 hover:text-orange-300';

  return (
    <div className="flex items-center gap-3">
      {socialLinks.map(link => {
        const Icon = socialIcons[link.id];

        return (
          <ExternalLink
            key={link.id}
            href={link.href}
            aria-label={link.label}
            className={className}
          >
            <Icon size={18} aria-hidden="true" />
          </ExternalLink>
        );
      })}
    </div>
  );
}
