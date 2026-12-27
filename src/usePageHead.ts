import { useHead } from '@unhead/react';
import { SITE_URL } from './config';
import { locales, type Lang } from './i18n/locales';

type PageHead = Readonly<{
  title: string;
  description: string;
  /** The address after the language: empty for the front page. */
  path: string;
}>;

type AlternateLink = { rel: 'alternate'; hreflang: string; href: string };

export function usePageHead({ title, description, path }: PageHead): void {
  function alternateLink(hreflang: string, lang: Lang): AlternateLink {
    return { rel: 'alternate', hreflang, href: `${SITE_URL}/${lang}${path}` };
  }

  useHead({
    title,
    meta: [{ name: 'description', content: description }],
    link: [
      ...locales.langs.map((lang: Lang): AlternateLink => alternateLink(lang, lang)),
      alternateLink('x-default', locales.defaultLang),
    ],
  });
}
