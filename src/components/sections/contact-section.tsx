import { Container } from '@/components/ui/container';
import { ExternalLink } from '@/components/ui/external-link';
import { SocialIconLinks } from '@/components/ui/social-icon-links';
import { siteConfig } from '@/data/site-config';
import type { Dictionary } from '@/i18n';
import { getWhatsAppUrl } from '@/lib/whatsapp';
import { ArrowRight, Linkedin, MessageCircle } from 'lucide-react';

export function ContactSection({ dict }: { dict: Dictionary }) {
  const { contact } = dict;

  return (
    <section
      id="contato"
      className="section-space"
      aria-labelledby="contato-heading"
    >
      <Container>
        <div className="relative overflow-hidden rounded-[2rem] border border-orange-500/20 bg-orange-500 px-6 py-12 text-black sm:px-12 sm:py-16 lg:px-20 lg:py-20">
          <div
            aria-hidden="true"
            className="absolute -right-28 -top-28 h-80 w-80 rounded-full border-[60px] border-black/5"
          />
          <div
            aria-hidden="true"
            className="absolute -bottom-40 left-1/3 h-80 w-80 rounded-full bg-white/10 blur-3xl"
          />

          <div className="relative grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.28em]">
                {contact.eyebrow}
              </p>

              <h2
                id="contato-heading"
                className="mt-5 max-w-4xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl"
              >
                {contact.title}
              </h2>

              <p className="mt-6 max-w-2xl text-base leading-7 text-black/80 sm:text-lg">
                {contact.text}
              </p>

              <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-black/80">
                {contact.perks.map(perk => (
                  <li key={perk} className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-black"
                    />
                    {perk}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex w-full flex-col gap-3 lg:w-auto lg:min-w-72">
              <ExternalLink
                href={getWhatsAppUrl(contact.whatsappMessage)}
                aria-label={contact.whatsappLabel}
                className="focus-ring group inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full bg-black px-5 py-4 text-[15px] font-semibold text-white transition hover:-translate-y-0.5 hover:bg-zinc-900 sm:gap-3 sm:px-7 sm:text-base"
              >
                <MessageCircle
                  size={20}
                  aria-hidden="true"
                  className="transition group-hover:scale-110"
                />
                {contact.whatsappCta}
                <ArrowRight
                  size={18}
                  aria-hidden="true"
                  className="hidden transition group-hover:translate-x-1 sm:block"
                />
              </ExternalLink>

              <ExternalLink
                href={siteConfig.social.linkedin}
                className="focus-ring inline-flex min-h-14 items-center justify-center gap-2.5 rounded-full border-2 border-black px-5 py-4 text-[15px] font-semibold text-black transition hover:bg-black hover:text-white sm:gap-3 sm:px-7 sm:text-base"
              >
                <Linkedin size={20} aria-hidden="true" />
                {contact.linkedinCta}
              </ExternalLink>

              <p className="text-center text-xs text-black/70">
                {contact.replyNote}
              </p>
            </div>
          </div>

          <div className="relative mt-12 flex flex-col gap-5 border-t border-black/20 pt-7 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-black/70">{contact.socialText}</p>
            <SocialIconLinks labels={dict.social} variant="light" />
          </div>
        </div>
      </Container>
    </section>
  );
}
