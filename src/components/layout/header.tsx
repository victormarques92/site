import { Logo } from '@/components/brand/logo';
import { MobileMenu } from '@/components/layout/mobile-menu';
import { Container } from '@/components/ui/container';
import { navigation } from '@/data/navigation';
import { siteConfig } from '@/data/site-config';

export function Header() {
  return (
    <header className="border-line fixed inset-x-0 top-0 z-50 border-b bg-ink/95">
      <Container className="flex h-20 items-center justify-between">
        <a
          href="#inicio"
          className="focus-ring flex items-center gap-3 rounded-lg"
          aria-label={`${siteConfig.name} — ir ao início`}
        >
          <Logo className="h-10 w-10" />
          <div className="hidden sm:block">
            <p className="text-sm font-semibold tracking-wide">
              {siteConfig.name.toUpperCase()}
            </p>
            <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-400">
              Software & Frontend
            </p>
          </div>
        </a>

        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Navegação principal"
        >
          {navigation.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              className="focus-ring rounded text-sm text-zinc-300 transition hover:text-white"
            >
              {label}
            </a>
          ))}
          <a
            href="#contato"
            className="focus-ring rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-black transition hover:bg-orange-400"
          >
            Solicitar orçamento
          </a>
        </nav>

        <MobileMenu />
      </Container>
    </header>
  );
}
