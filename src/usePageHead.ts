import { useHead } from '@unhead/react';
import type { i18n as I18next } from 'i18next';
import { useTranslation } from 'react-i18next';
import { mainPagePath, SITE_URL } from './config';
import { locales, type Lang } from './i18n/locales';

type PageHead = Readonly<{
  title: string;
  description: string;
  /** The address after the language and colour mode: empty for the front page. */
  path: string;
}>;

type AlternateLink = { rel: 'alternate'; hreflang: string; href: string };

type CanonicalLink = { rel: 'canonical'; href: string };

export function usePageHead({ title, description, path }: PageHead): void {
  const { i18n }: { i18n: I18next } = useTranslation();

  function alternateLink(hreflang: string, lang: Lang): AlternateLink {
    return { rel: 'alternate', hreflang, href: `${SITE_URL}${mainPagePath(lang, path)}` };
  }

  const canonicalLink: CanonicalLink = {
    rel: 'canonical',
    href: `${SITE_URL}${mainPagePath(i18n.language, path)}`,
  };
  useHead({
    title,
    meta: [{ name: 'description', content: description }],
    link: [
      canonicalLink,
      ...locales.langs.map((lang: Lang): AlternateLink => alternateLink(lang, lang)),
      alternateLink('x-default', locales.defaultLang),
    ],
  });
}
