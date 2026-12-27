import type { TFunction } from 'i18next';
import type { ReactElement } from 'react';
import { useTranslation } from 'react-i18next';
import { SectionId } from '../../config';
import { PROFILE_IMAGE, profile } from '../../content';
import * as styles from './Bio.css';

const SENTENCE_END: RegExp = /(?<=\.) /;

export function Bio(): ReactElement {
  const { t }: { t: TFunction } = useTranslation();
  const sentences: string[] = t('profile.bio').split(SENTENCE_END);

  return (
    <section
      id={SectionId.About}
      className={styles.section}
      aria-label={t('common.ariaLabels.section', { title: t('navigation.sections.about') })}
    >
      <div className={styles.content}>
        <img
          className={styles.photo}
          src={PROFILE_IMAGE}
          alt={t('bio.ariaLabels.image', { name: t('profile.name'), title: t('profile.title') })}
          fetchPriority="high"
        />
        <h1 className={styles.name}>{t('profile.name')}</h1>
        <h2 className={styles.title}>{t('profile.title')}</h2>
        <p className={styles.text}>
          {sentences.map((sentence: string): ReactElement => (
            <span
              key={sentence}
              className={styles.sentence}
            >
              {sentence}
            </span>
          ))}
        </p>
        <p className={styles.education}>
          {t('bio.education', {
            university: t('profile.university'),
            year: profile.graduationYear,
          })}
        </p>
      </div>
    </section>
  );
}
