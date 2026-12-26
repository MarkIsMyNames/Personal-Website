import type { ParseKeys, TFunction } from 'i18next';
import { useState, type ReactElement } from 'react';
import { useTranslation } from 'react-i18next';
import { SectionId } from '../../config';
import type { WorkEntry } from '../../content';
import { sectionTitle } from '../../styles/shared.css';
import { ImageModal } from '../ImageModal/ImageModal';
import * as styles from './Projects.css';

type ProjectsProps = Readonly<{ entries: readonly WorkEntry[] }>;

type OpenImage = Readonly<{ images: readonly string[]; index: number }>;

export function Projects({ entries }: ProjectsProps): ReactElement {
  const { t }: { t: TFunction } = useTranslation();
  const [openImage, setOpenImage]: [OpenImage | null, (image: OpenImage | null) => void] =
    useState<OpenImage | null>(null);
  const openImageUrl: string | undefined = openImage?.images.at(openImage.index);

  /** Null when there is no image that far from the open one. */
  function showImage({ images, index }: OpenImage): (() => void) | null {
    return index in images ?
        (): void => {
          setOpenImage({ images, index });
        }
      : null;
  }

  return (
    <section
      id={SectionId.Projects}
      className={styles.section}
      aria-label={t('common.ariaLabels.section', { title: t('navigation.sections.projects') })}
    >
      <h2 className={sectionTitle}>{t('projects.sectionTitle')}</h2>
      <ul
        className={styles.list}
        aria-label={t('projects.ariaLabels.list')}
      >
        {entries.map((entry: WorkEntry): ReactElement => (
          <li
            key={entry.title}
            className={styles.card}
          >
            <div
              className={styles.images}
              data-single={entry.images.length === 1 || undefined}
            >
              {entry.images.map((image: string, index: number): ReactElement => (
                <button
                  key={image}
                  type="button"
                  className={styles.imageButton}
                  aria-label={t('projects.ariaLabels.viewImage', {
                    index: index + 1,
                    title: t(entry.title),
                  })}
                  onClick={(): void => {
                    setOpenImage({ images: entry.images, index });
                  }}
                >
                  <img
                    className={styles.image}
                    src={image}
                    alt={t('projects.ariaLabels.screenshotAlt', {
                      title: t(entry.title),
                      index: index + 1,
                      total: entry.images.length,
                    })}
                  />
                </button>
              ))}
            </div>
            <div className={styles.content}>
              <h3 className={styles.title}>{t(entry.title)}</h3>
              <p className={styles.role}>{t(entry.role)}</p>
              <p className={styles.description}>{t(entry.description)}</p>
              <ul className={styles.highlights}>
                {entry.highlights.map((highlight: ParseKeys): ReactElement => (
                  <li
                    key={highlight}
                    className={styles.highlight}
                  >
                    {t(highlight)}
                  </li>
                ))}
              </ul>
              <ul className={styles.tags}>
                {entry.tags.map((tag: ParseKeys): ReactElement => (
                  <li
                    key={tag}
                    className={styles.tag}
                  >
                    {t(tag)}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
      {openImage === null || openImageUrl === undefined ? null : (
        <ImageModal
          imageUrl={openImageUrl}
          altText={t('imageModal.ariaLabels.image', { index: openImage.index + 1 })}
          onClose={(): void => {
            setOpenImage(null);
          }}
          onPrevious={showImage({ ...openImage, index: openImage.index - 1 })}
          onNext={showImage({ ...openImage, index: openImage.index + 1 })}
        />
      )}
    </section>
  );
}
