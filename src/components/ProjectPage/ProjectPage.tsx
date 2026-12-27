import 'yet-another-react-lightbox/styles.css';
import type { TFunction } from 'i18next';
import { useState, type ReactElement } from 'react';
import { useTranslation } from 'react-i18next';
import { FaArrowLeft, FaCaretRight } from 'react-icons/fa';
import { Link, Navigate, useLocation, useParams, type Location } from 'react-router';
import Lightbox from 'yet-another-react-lightbox';
import { projectPath } from '../../config';
import type { Content, Project, Term } from '../../content';
import { imageUrl } from '../../images';
import { button, heading } from '../../styles/shared.css';
import { useContent } from '../../useContent';
import { usePageHead } from '../../usePageHead';
import * as styles from './ProjectPage.css';

const FRONT_PAGE: string = '..';

export function ProjectPage(): ReactElement {
  const { projects }: Content = useContent();
  const { id }: { id?: string } = useParams();
  const project: Project | undefined = projects.find((entry: Project): boolean => entry.id === id);
  return project === undefined ?
      <Navigate
        to={FRONT_PAGE}
        replace
      />
    : <Details project={project} />;
}

function Details({ project }: Readonly<{ project: Project }>): ReactElement {
  const { t }: { t: TFunction } = useTranslation();
  const { search: address }: Location = useLocation();
  const [openImage, setOpenImage]: [number | null, (index: number | null) => void] = useState<
    number | null
  >(null);
  const images: string[] = project.images.map(imageUrl);
  usePageHead({
    title: `${project.title} - ${t('profile.name')}`,
    description: project.description,
    path: projectPath(project.id),
  });

  return (
    <article className={styles.article}>
      <Link
        className={button}
        to={{ pathname: FRONT_PAGE, search: address }}
      >
        <FaArrowLeft aria-hidden />
        {t('project.back')}
      </Link>
      <header>
        <h2 className={heading}>{project.title}</h2>
        <p className={styles.role}>{project.role}</p>
      </header>
      <div className={styles.images}>
        {images.map((image: string, index: number): ReactElement => (
          <button
            key={image}
            type="button"
            className={styles.imageButton}
            aria-label={t('project.viewImage', { index: index + 1, total: images.length })}
            onClick={(): void => {
              setOpenImage(index);
            }}
          >
            <img
              className={styles.image}
              data-logo={images.length === 1 || undefined}
              src={image}
              alt=""
            />
          </button>
        ))}
      </div>
      <p className={styles.description}>{project.description}</p>
      <ul className={styles.highlights}>
        {project.highlights.map((highlight: string): ReactElement => (
          <li
            key={highlight}
            className={styles.highlight}
          >
            <FaCaretRight
              className={styles.marker}
              aria-hidden
            />
            {highlight}
          </li>
        ))}
      </ul>
      <ul className={styles.tags}>
        {project.tags.map(({ id, name }: Term): ReactElement => (
          <li
            key={id}
            className={styles.tag}
          >
            {name}
          </li>
        ))}
      </ul>
      {project.links.map(({ name, url }: Project['links'][number]): ReactElement => (
        <a
          key={url}
          className={button}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
        >
          {name}
        </a>
      ))}
      <Lightbox
        open={openImage !== null}
        index={openImage ?? 0}
        close={(): void => {
          setOpenImage(null);
        }}
        slides={images.map((src: string): { src: string; alt: string } => ({
          src,
          alt: project.title,
        }))}
        carousel={{ finite: true }}
        controller={{ closeOnBackdropClick: true }}
        render={
          images.length === 1 ? { buttonPrev: (): null => null, buttonNext: (): null => null } : {}
        }
        labels={{
          Lightbox: t('viewer.label', { title: project.title }),
          'Photo gallery': t('viewer.label', { title: project.title }),
          Carousel: t('viewer.carousel'),
          Slide: t('viewer.slide'),
          Close: t('viewer.close'),
          Previous: t('viewer.previous'),
          Next: t('viewer.next'),
          '{index} of {total}': t('viewer.position'),
        }}
      />
    </article>
  );
}
