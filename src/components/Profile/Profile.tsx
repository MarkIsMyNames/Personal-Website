import type { TFunction } from 'i18next';
import type { ReactElement } from 'react';
import { useTranslation } from 'react-i18next';
import { FaEnvelope, FaGithub, FaMoon, FaSun } from 'react-icons/fa';
import { ColorScheme, switchColorScheme, useColorScheme } from '../../colorScheme';
import { PROFILE_IMAGE, profile, type Skill } from '../../content';
import { button } from '../../styles/shared.css';
import { useContent } from '../../useContent';
import * as styles from './Profile.css';

const GITHUB: string = 'GitHub';

export function Profile(): ReactElement {
  const { t }: { t: TFunction } = useTranslation();
  const isDark: boolean = useColorScheme() === ColorScheme.Dark;
  const { skills }: { skills: readonly Skill[] } = useContent();

  return (
    <aside className={styles.column}>
      <div className={styles.profile}>
        <header className={styles.introduction}>
          <img
            className={styles.photo}
            src={PROFILE_IMAGE}
            alt={t('profile.photo', { name: t('profile.name'), title: t('profile.title') })}
            fetchPriority="high"
          />
          <h1 className={styles.name}>{t('profile.name')}</h1>
          <p className={styles.title}>{t('profile.title')}</p>
        </header>
        <div className={styles.about}>
          <p>{t('profile.bio')}</p>
          <p>
            {t('profile.education', {
              university: t('profile.university'),
              year: profile.graduationYear,
            })}
          </p>
          <div className={styles.links}>
            <a
              className={button}
              href={`mailto:${profile.email}`}
            >
              <FaEnvelope aria-hidden />
              {t('profile.email')}
            </a>
            <a
              className={button}
              href={`https://github.com/${profile.github}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub aria-hidden />
              {GITHUB}
            </a>
            <button
              type="button"
              className={button}
              onClick={switchColorScheme}
            >
              {isDark ?
                <FaSun aria-hidden />
              : <FaMoon aria-hidden />}
              {t(isDark ? 'profile.lightMode' : 'profile.darkMode')}
            </button>
          </div>
        </div>
        <section className={styles.skills}>
          <h2 className={styles.skillsHeading}>{t('profile.skills')}</h2>
          <ul className={styles.skillList}>
            {skills.map(({ name, Icon }: Skill): ReactElement => (
              <li
                key={name}
                className={styles.skill}
              >
                <Icon aria-hidden />
                {name}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </aside>
  );
}
