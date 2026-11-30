import type { Locale } from '@/i18n/config';
import { en } from '@/i18n/en';
import { pt } from '@/i18n/pt';
import type { Dictionary } from '@/i18n/types';

const dictionaries: Record<Locale, Dictionary> = { pt, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Locale } from '@/i18n/config';
export type { Dictionary } from '@/i18n/types';
