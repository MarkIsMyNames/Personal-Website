import type { ParseKeys, TFunction } from 'i18next';
import type { ReactElement } from 'react';
import { useTranslation } from 'react-i18next';
import { PAGE_TOP_HREF, SectionId } from '../../config';
import { PROFILE_IMAGE } from '../../content';
import * as styles from './Navigation.css';
import { useHideOnScroll } from './useHideOnScroll';

type NavLink = Readonly<{ href: string; section: ParseKeys }>;

const LINKS: readonly NavLink[] = [
  { href: PAGE_TOP_HREF, section: 'navigation.sections.about' },
  { href: `#${SectionId.Skills}`, section: 'navigation.sections.skills' },
  { href: `#${SectionId.Projects}`, section: 'navigation.sections.projects' },
  { href: `#${SectionId.Contact}`, section: 'navigation.sections.contact' },
];

export function Navigation(): ReactElement {
  const { t }: { t: TFunction } = useTranslation();
  const { hidden, pause }: ReturnType<typeof useHideOnScroll> = useHideOnScroll();

  return (
    <nav
      className={styles.nav}
      data-hidden={hidden || undefined}
      aria-label={t('navigation.ariaLabels.nav')}
    >
      <div className={styles.container}>
        <a
          className={styles.brand}
          href={PAGE_TOP_HREF}
          aria-label={t('navigation.ariaLabels.brand', {
            name: t('profile.name'),
            section: t('navigation.sections.about'),
          })}
          onClick={pause}
        >
          <img
            className={styles.brandPhoto}
            src={PROFILE_IMAGE}
            alt={t('navigation.ariaLabels.profileImage', { name: t('profile.name') })}
          />
          <span className={styles.brandName}>{t('profile.name')}</span>
        </a>
        <ul className={styles.links}>
          {LINKS.map(({ href, section }: NavLink): ReactElement => (
            <li key={section}>
              <a
                className={styles.link}
                href={href}
                aria-label={t('navigation.ariaLabels.link', { section: t(section) })}
                onClick={pause}
              >
                {t(section)}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
