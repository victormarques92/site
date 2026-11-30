import { Container } from '@/components/ui/container';
import { siteConfig } from '@/data/site-config';
import type { Dictionary, Locale } from '@/i18n';
import { assetPath } from '@/lib/paths';
import { ArrowRight, FileDown, ShieldCheck } from 'lucide-react';
import Image from 'next/image';

type HeroSectionProps = { locale: Locale; dict: Dictionary };

export function HeroSection({ locale, dict }: HeroSectionProps) {
  const { hero } = dict;

  return (
    <section
      id="inicio"
      // overflow-x-clip: o brilho decorativo (34rem) é mais largo que telas de celular.
      className="relative flex min-h-svh items-center overflow-x-clip pt-28"
      aria-labelledby="hero-heading"
    >
      <div
        aria-hidden="true"
        className="bg-grid absolute inset-0 bg-[size:54px_54px] [mask-image:linear-gradient(to_bottom,black,transparent_90%)]"
      />
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/3 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-orange-600/10 blur-[100px]"
      />

      <Container className="relative grid items-center gap-14 py-16 lg:grid-cols-[1.2fr_0.8fr]">
        <div>
          <p className="mb-7 inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-2 text-xs font-medium text-orange-300">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-orange-400"
            />
            {hero.badge}
          </p>

          <h1
            id="hero-heading"
            className="max-w-4xl font-display text-5xl font-semibold leading-[1.03] tracking-[-0.045em] sm:text-6xl lg:text-7xl"
          >
            {hero.titleStart}{' '}
            <span className="text-orange-400">{hero.titleHighlight}</span>{' '}
            {hero.titleEnd}
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-zinc-300">
            {hero.intro}
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a
              href="#contato"
              className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-orange-500 px-7 py-4 font-semibold text-black transition hover:bg-orange-400"
            >
              {hero.primaryCta}
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a
              href={assetPath(siteConfig.resume[locale])}
              target="_blank"
              rel="noopener"
              className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line px-7 py-4 font-semibold text-zinc-100 transition hover:border-zinc-500 hover:bg-white/5"
            >
              <FileDown size={18} aria-hidden="true" />
              {hero.secondaryCta}
            </a>
          </div>

          <div className="mt-12 grid max-w-2xl grid-cols-3 gap-5 border-t border-line pt-7">
            {hero.stats.map(stat => (
              <div key={stat.id}>
                <p className="text-xl font-semibold sm:text-2xl">
                  {stat.value}
                </p>
                <p className="text-xs text-zinc-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div className="card shadow-glow relative aspect-square p-10">
            <div
              aria-hidden="true"
              className="absolute inset-6 rounded-full border border-orange-500/10"
            />
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="relative h-52 w-52 overflow-hidden rounded-full">
                <Image
                  src={assetPath(siteConfig.images.profile)}
                  alt={`${siteConfig.name}, ${dict.meta.role}`}
                  width={208}
                  height={208}
                  sizes="208px"
                  priority
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-8 text-xs uppercase tracking-[0.32em] text-zinc-400">
                {siteConfig.name}
              </p>
              <p className="mt-2 font-medium">{dict.meta.role}</p>
            </div>
          </div>

          <div className="card absolute -bottom-6 -left-5 flex items-center gap-3 px-5 py-4 max-[360px]:static max-[360px]:mt-4">
            <ShieldCheck
              className="shrink-0 text-orange-400"
              aria-hidden="true"
            />
            <div>
              <p className="text-sm font-medium">{hero.cardTitle}</p>
              <p className="text-xs text-zinc-400">{hero.cardText}</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
