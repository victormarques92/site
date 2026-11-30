import { Container } from '@/components/ui/container';
import { ExternalLink } from '@/components/ui/external-link';
import { SectionHeading } from '@/components/ui/section-heading';
import { siteConfig } from '@/data/site-config';
import type { Dictionary, Locale } from '@/i18n';
import { otherLocale } from '@/i18n/config';
import { assetPath } from '@/lib/paths';
import { Check, FileDown, Linkedin } from 'lucide-react';

type CareerSectionProps = { locale: Locale; dict: Dictionary };

export function CareerSection({ locale, dict }: CareerSectionProps) {
  const { career } = dict;
  const altLocale = otherLocale(locale);

  return (
    <section
      id="carreira"
      className="section-space border-y border-line bg-[#0c0c0c]"
      aria-labelledby="carreira-heading"
    >
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="flex flex-col">
          <SectionHeading
            id="carreira-heading"
            eyebrow={career.eyebrow}
            title={career.title}
            description={career.description}
          />

          <h3 className="mt-10 text-sm font-semibold uppercase tracking-wider text-zinc-400">
            {career.achievementsTitle}
          </h3>
          <ul className="mt-4 grid gap-3">
            {career.achievements.map(item => (
              <li key={item} className="flex items-start gap-3 text-zinc-200">
                <Check
                  size={18}
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-orange-400"
                />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={assetPath(siteConfig.resume[locale])}
              target="_blank"
              rel="noopener"
              className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-orange-500 px-6 py-3 font-semibold text-black transition hover:bg-orange-400"
            >
              <FileDown size={18} aria-hidden="true" />
              {career.resumeCta}
            </a>
            <a
              href={assetPath(siteConfig.resume[altLocale])}
              hrefLang={altLocale === 'pt' ? 'pt-BR' : 'en'}
              target="_blank"
              rel="noopener"
              className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line px-6 py-3 font-semibold text-zinc-100 transition hover:border-zinc-500 hover:bg-white/5"
            >
              <FileDown size={18} aria-hidden="true" />
              {career.resumeAltCta}
            </a>
            <ExternalLink
              href={siteConfig.social.linkedin}
              className="focus-ring inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-line px-6 py-3 font-semibold text-zinc-100 transition hover:border-zinc-500 hover:bg-white/5"
            >
              <Linkedin size={18} aria-hidden="true" />
              {career.linkedinCta}
            </ExternalLink>
          </div>
        </div>

        <dl className="card grid divide-y divide-line self-start">
          {career.facts.map(fact => (
            <div
              key={fact.id}
              className="grid gap-1 px-6 py-5 sm:grid-cols-[9rem_1fr] sm:gap-6 sm:px-8"
            >
              <dt className="text-xs font-semibold uppercase tracking-wider text-orange-400 sm:pt-0.5">
                {fact.label}
              </dt>
              <dd className="text-zinc-200">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
