import type { TFunction } from 'i18next';
import type { ReactElement } from 'react';
import { useTranslation } from 'react-i18next';
import { SectionId } from '../../config';
import type { Skill } from '../../content';
import { sectionTitle } from '../../styles/shared.css';
import * as styles from './Skills.css';

type SkillsProps = Readonly<{ skills: readonly Skill[] }>;

export function Skills({ skills }: SkillsProps): ReactElement {
  const { t }: { t: TFunction } = useTranslation();
  return (
    <section
      id={SectionId.Skills}
      className={styles.section}
      aria-label={t('common.ariaLabels.section', { title: t('navigation.sections.skills') })}
    >
      <h2 className={sectionTitle}>{t('skills.sectionTitle')}</h2>
      <ul
        className={styles.grid}
        aria-label={t('skills.ariaLabels.list')}
      >
        {skills.map(({ name, Icon }: Skill): ReactElement => (
          <li
            key={name}
            className={styles.card}
          >
            <Icon
              className={styles.icon}
              aria-hidden
            />
            <span className={styles.name}>{t(`skills.names.${name}`)}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
