import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { SkipLink } from '@/components/layout/skip-link';
import { AboutSection } from '@/components/sections/about-section';
import { CareerSection } from '@/components/sections/career-section';
import { ContactSection } from '@/components/sections/contact-section';
import { HeroSection } from '@/components/sections/hero-section';
import { ResultsSection } from '@/components/sections/results-section';
import { ServicesSection } from '@/components/sections/services-section';
import { getDictionary, type Locale } from '@/i18n';
import { getStructuredData } from '@/lib/structured-data';

export function SitePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(getStructuredData(locale)),
        }}
      />
      <SkipLink label={dict.skipLink} />
      <Header locale={locale} dict={dict} />
      <main id="conteudo-principal">
        <HeroSection locale={locale} dict={dict} />
        <ServicesSection dict={dict} />
        <ResultsSection dict={dict} />
        <AboutSection dict={dict} />
        <CareerSection locale={locale} dict={dict} />
        <ContactSection dict={dict} />
      </main>
      <Footer dict={dict} />
    </>
  );
}
