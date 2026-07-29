import { Logo } from '@/components/brand/logo';
import { Container } from '@/components/ui/container';
import { siteConfig } from '@/data/site-config';

const COPYRIGHT_YEAR = 2026;

export function Footer() {
  return (
    <footer className="border-line border-t py-8">
      <Container className="flex flex-col items-center justify-between gap-4 text-sm text-zinc-400 sm:flex-row">
        <div className="flex items-center gap-3">
          <Logo className="h-8 w-8" />
          <span>
            © {COPYRIGHT_YEAR} {siteConfig.name}
          </span>
        </div>
        <p>Desenvolvido com Next.js e Tailwind CSS.</p>
      </Container>
    </footer>
  );
}
