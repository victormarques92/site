import { Logo } from '@/components/brand/logo';
import { LanguageSwitch } from '@/components/layout/language-switch';
import { MobileMenu } from '@/components/layout/mobile-menu';
import { Container } from '@/components/ui/container';
import { siteConfig } from '@/data/site-config';
import type { Dictionary, Locale } from '@/i18n';

type HeaderProps = { locale: Locale; dict: Dictionary };

export function Header({ locale, dict }: HeaderProps) {
  const { header, nav } = dict;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-ink/95">
      <Container className="flex h-20 items-center justify-between">
        <a
          href="#inicio"
          className="focus-ring flex items-center gap-3 rounded-lg"
          aria-label={header.homeLabel}
        >
          <Logo className="h-10 w-10" label={dict.logoLabel} />
          <div className="hidden sm:block">
            <p className="text-sm font-semibold tracking-wide">
              {siteConfig.name.toUpperCase()}
            </p>
            <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-400">
              {header.tagline}
            </p>
          </div>
        </a>

        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label={header.navLabel}
        >
          {nav.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className="focus-ring rounded text-sm text-zinc-300 transition hover:text-white"
            >
              {label}
            </a>
          ))}
          <LanguageSwitch locale={locale} dict={dict} />
          <a
            href="#contato"
            className="focus-ring rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-black transition hover:bg-orange-400"
          >
            {header.cta}
          </a>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitch locale={locale} dict={dict} />
          <MobileMenu
            items={nav}
            cta={header.cta}
            navLabel={header.mobileNavLabel}
            openLabel={header.openMenu}
            closeLabel={header.closeMenu}
          />
        </div>
      </Container>
    </header>
  );
}
