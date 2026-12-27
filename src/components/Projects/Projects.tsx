import type { TFunction } from 'i18next';
import { useState, type ReactElement } from 'react';
import { useTranslation } from 'react-i18next';
import { SectionId } from '../../config';
import type { Project } from '../../content';
import { sectionTitle } from '../../styles/shared.css';
import { ImageModal } from '../ImageModal/ImageModal';
import * as styles from './Projects.css';

type ProjectsProps = Readonly<{ projects: readonly Project[] }>;

type OpenImage = Readonly<{ images: readonly string[]; index: number }>;

export function Projects({ projects }: ProjectsProps): ReactElement {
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
        {projects.map((project: Project): ReactElement => (
          <li
            key={project.id}
            className={styles.card}
          >
            <div
              className={styles.images}
              data-single={project.images.length === 1 || undefined}
            >
              {project.images.map((image: string, index: number): ReactElement => (
                <button
                  key={image}
                  type="button"
                  className={styles.imageButton}
                  aria-label={t('projects.ariaLabels.viewImage', {
                    index: index + 1,
                    title: project.title,
                  })}
                  onClick={(): void => {
                    setOpenImage({ images: project.images, index });
                  }}
                >
                  <img
                    className={styles.image}
                    src={image}
                    alt={t('projects.ariaLabels.screenshotAlt', {
                      title: project.title,
                      index: index + 1,
                      total: project.images.length,
                    })}
                  />
                </button>
              ))}
            </div>
            <div className={styles.content}>
              <h3 className={styles.title}>{project.title}</h3>
              <p className={styles.role}>{project.role}</p>
              <p className={styles.description}>{project.description}</p>
              <ul className={styles.highlights}>
                {project.highlights.map((highlight: string): ReactElement => (
                  <li
                    key={highlight}
                    className={styles.highlight}
                  >
                    {highlight}
                  </li>
                ))}
              </ul>
              <ul className={styles.tags}>
                {project.tags.map((tag: string): ReactElement => (
                  <li
                    key={tag}
                    className={styles.tag}
                  >
                    {tag}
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
