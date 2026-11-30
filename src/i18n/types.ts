export type ServiceIcon = 'code' | 'layers' | 'smartphone' | 'gauge';
export type HighlightIcon = 'rocket' | 'lock' | 'messages' | 'check';

export type NavItem = { id: string; label: string };
export type Stat = { id: string; value: string; label: string };
export type Service = {
  id: string;
  icon: ServiceIcon;
  title: string;
  text: string;
};
export type Project = {
  id: string;
  tag: string;
  title: string;
  result: string;
  text: string;
  technologies: readonly string[];
};
export type Highlight = {
  id: string;
  icon: HighlightIcon;
  title: string;
  text: string;
};
export type Fact = { id: string; label: string; value: string };

export type Dictionary = {
  meta: {
    title: string;
    role: string;
    headline: string;
    description: string;
    keywords: readonly string[];
  };
  skipLink: string;
  logoLabel: string;
  header: {
    homeLabel: string;
    tagline: string;
    navLabel: string;
    mobileNavLabel: string;
    openMenu: string;
    closeMenu: string;
    cta: string;
    languageSwitch: { label: string; ariaLabel: string };
  };
  nav: readonly NavItem[];
  hero: {
    badge: string;
    titleStart: string;
    titleHighlight: string;
    titleEnd: string;
    intro: string;
    primaryCta: string;
    secondaryCta: string;
    stats: readonly Stat[];
    cardTitle: string;
    cardText: string;
  };
  services: {
    eyebrow: string;
    title: string;
    aside: string;
    items: readonly Service[];
  };
  results: {
    eyebrow: string;
    title: string;
    description: string;
    resultLabel: string;
    items: readonly Project[];
  };
  about: {
    eyebrow: string;
    title: string;
    description: string;
    items: readonly Highlight[];
  };
  career: {
    eyebrow: string;
    title: string;
    description: string;
    facts: readonly Fact[];
    achievementsTitle: string;
    achievements: readonly string[];
    resumeCta: string;
    resumeAltCta: string;
    linkedinCta: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    text: string;
    perks: readonly string[];
    whatsappCta: string;
    whatsappLabel: string;
    whatsappMessage: string;
    linkedinCta: string;
    replyNote: string;
    socialText: string;
  };
  social: { linkedin: string; github: string };
  footer: { builtWith: string };
};
