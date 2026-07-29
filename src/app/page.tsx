import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { SkipLink } from '@/components/layout/skip-link';
import { AboutSection } from '@/components/sections/about-section';
import { ContactSection } from '@/components/sections/contact-section';
import { HeroSection } from '@/components/sections/hero-section';
import { ResultsSection } from '@/components/sections/results-section';
import { ServicesSection } from '@/components/sections/services-section';
import { getStructuredData } from '@/lib/structured-data';

export default function HomePage() {
  const structuredData = getStructuredData();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData),
        }}
      />
      <SkipLink />
      <Header />
      <main id="conteudo-principal">
        <HeroSection />
        <ServicesSection />
        <ResultsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
