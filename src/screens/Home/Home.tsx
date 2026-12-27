import { useHead } from '@unhead/react';
import type { i18n as I18next, TFunction } from 'i18next';
import type { ReactElement } from 'react';
import { useTranslation } from 'react-i18next';
import { Bio } from '../../components/Bio/Bio';
import { Contact } from '../../components/Contact/Contact';
import { Navigation } from '../../components/Navigation/Navigation';
import { Projects } from '../../components/Projects/Projects';
import { Skills } from '../../components/Skills/Skills';
import { SITE_URL } from '../../config';
import { contentIn, type Content } from '../../content';
import { locales, type Lang } from '../../i18n/locales';
import * as styles from './Home.css';

type AlternateLink = { rel: 'alternate'; hreflang: string; href: string };

function alternateLink(hreflang: string, lang: Lang): AlternateLink {
  return { rel: 'alternate', hreflang, href: `${SITE_URL}/${lang}` };
}

export function Home(): ReactElement {
  const { t, i18n }: { t: TFunction; i18n: I18next } = useTranslation();
  const { skills, projects }: Content = contentIn(i18n.language);
  useHead({
    title: t('profile.name'),
    meta: [{ name: 'description', content: t('profile.bio') }],
    link: [
      ...locales.langs.map((lang: Lang): AlternateLink => alternateLink(lang, lang)),
      alternateLink('x-default', locales.defaultLang),
    ],
  });

  return (
    <>
      <Navigation />
      <main className={styles.main}>
        <Bio />
        <Skills skills={skills} />
        <Projects projects={projects} />
        <Contact />
      </main>
    </>
  );
}
