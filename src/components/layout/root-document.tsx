import { localeSettings, type Locale } from '@/i18n/config';
import { fontVariables } from '@/lib/fonts';
import type { ReactNode } from 'react';

type RootDocumentProps = {
  locale: Locale;
  children: ReactNode;
};

export function RootDocument({ locale, children }: RootDocumentProps) {
  return (
    <html lang={localeSettings[locale].htmlLang} className={fontVariables}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
