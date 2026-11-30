import type { Dictionary, Locale } from '@/i18n';
import { localeSettings, otherLocale } from '@/i18n/config';
import { assetPath } from '@/lib/paths';

type LanguageSwitchProps = { locale: Locale; dict: Dictionary };

export function LanguageSwitch({ locale, dict }: LanguageSwitchProps) {
  const target = otherLocale(locale);
  const { label, ariaLabel } = dict.header.languageSwitch;

  return (
    <a
      href={assetPath(localeSettings[target].path)}
      hrefLang={localeSettings[target].htmlLang}
      lang={localeSettings[target].htmlLang}
      aria-label={ariaLabel}
      className="focus-ring rounded-full border border-line px-3 py-1.5 text-xs font-semibold tracking-wider text-zinc-300 transition hover:border-orange-400 hover:text-white"
    >
      {label}
    </a>
  );
}
