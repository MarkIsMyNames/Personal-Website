import { useHead } from '@unhead/react';
import type { TFunction } from 'i18next';
import type { ReactElement } from 'react';
import { useTranslation } from 'react-i18next';
import { Bio } from '../../components/Bio/Bio';
import { Contact } from '../../components/Contact/Contact';
import { Navigation } from '../../components/Navigation/Navigation';
import { Projects } from '../../components/Projects/Projects';
import { Skills } from '../../components/Skills/Skills';
import { SITE_URL } from '../../config';
import { skills, workEntries } from '../../content';
import { locales, type Lang } from '../../i18n/locales';
import * as styles from './Home.css';

type AlternateLink = { rel: 'alternate'; hreflang: string; href: string };

function alternateLink(hreflang: string, lang: Lang): AlternateLink {
  return { rel: 'alternate', hreflang, href: `${SITE_URL}/${lang}` };
}

export function Home(): ReactElement {
  const { t }: { t: TFunction } = useTranslation();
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
        <Projects entries={workEntries} />
        <Contact />
      </main>
    </>
  );
}
