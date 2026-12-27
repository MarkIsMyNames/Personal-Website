import type { TFunction } from 'i18next';
import type { ReactElement } from 'react';
import { useTranslation } from 'react-i18next';
import { FaEnvelope, FaGithub } from 'react-icons/fa';
import { SectionId } from '../../config';
import { profile } from '../../content';
import { sectionTitle } from '../../styles/shared.css';
import * as styles from './Contact.css';

export function Contact(): ReactElement {
  const { t }: { t: TFunction } = useTranslation();
  return (
    <section
      id={SectionId.Contact}
      className={styles.section}
      aria-label={t('common.ariaLabels.section', { title: t('navigation.sections.contact') })}
    >
      <h2 className={sectionTitle}>{t('contact.sectionTitle')}</h2>
      <ul
        className={styles.links}
        aria-label={t('contact.ariaLabels.list')}
      >
        <li className={styles.item}>
          <a
            className={styles.link}
            href={`mailto:${profile.email}`}
            aria-label={t('contact.ariaLabels.email', { email: profile.email })}
          >
            <FaEnvelope
              className={styles.icon}
              aria-hidden
            />
            <span>{profile.email}</span>
          </a>
        </li>
        <li className={styles.item}>
          <a
            className={styles.link}
            href={`https://github.com/${profile.github}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('contact.ariaLabels.github', { username: profile.github })}
          >
            <FaGithub
              className={styles.icon}
              aria-hidden
            />
            <span>{t('contact.githubUrl', { username: profile.github })}</span>
          </a>
        </li>
      </ul>
    </section>
  );
}
