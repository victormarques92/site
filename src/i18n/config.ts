export const locales = ['pt', 'en'] as const;

export type Locale = (typeof locales)[number];

export const localeSettings: Record<
  Locale,
  { htmlLang: string; ogLocale: string; path: string }
> = {
  pt: { htmlLang: 'pt-BR', ogLocale: 'pt_BR', path: '/' },
  en: { htmlLang: 'en', ogLocale: 'en_US', path: '/en/' },
};

export function otherLocale(locale: Locale): Locale {
  return locale === 'pt' ? 'en' : 'pt';
}
