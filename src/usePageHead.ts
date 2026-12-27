import { useHead } from '@unhead/react';
import type { i18n as I18next } from 'i18next';
import { useTranslation } from 'react-i18next';
import { mainPagePath, SITE_URL } from './config';
import { locales, type Lang } from './i18n/locales';

/** `path` is the address after the language and colour mode: empty for the front page. */
type PageHead = { title: string; description: string; path: string };
type AlternateLink = { rel: 'alternate'; hreflang: string; href: string };

export function usePageHead({ title, description, path }: PageHead): void {
  const { i18n }: { i18n: I18next } = useTranslation();

  function hrefIn(lang: string): string {
    return `${SITE_URL}${mainPagePath(lang, path)}`;
  }

  useHead({
    title,
    meta: [{ name: 'description', content: description }],
    link: [
      { rel: 'canonical', href: hrefIn(i18n.language) },
      { rel: 'alternate', hreflang: 'x-default', href: hrefIn(locales.defaultLang) },
      ...locales.langs.map((lang: Lang): AlternateLink => ({
        rel: 'alternate',
        hreflang: lang,
        href: hrefIn(lang),
      })),
    ],
  });
}
