import type { TFunction } from 'i18next';
import type { ReactElement } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import { projectPath } from '../../config';
import type { Content, Project } from '../../content';
import { thumbnailUrl } from '../../images';
import { heading } from '../../styles/shared.css';
import { useContent } from '../../useContent';
import { usePageHead } from '../../usePageHead';
import * as styles from './WorkList.css';

const TAGS_ON_A_ROW: number = 3;

export function WorkList(): ReactElement {
  const { t }: { t: TFunction } = useTranslation();
  const { projects }: Content = useContent();
  usePageHead({ title: t('profile.name'), description: t('profile.bio'), path: '' });

  return (
    <>
      <h2 className={heading}>{t('work.heading')}</h2>
      <ul className={styles.list}>
        {projects.map((project: Project): ReactElement => (
          <li key={project.id}>
            <Link
              className={styles.row}
              to={`.${projectPath(project.id)}`}
            >
              {project.images.slice(0, 1).map((image: string): ReactElement => (
                <img
                  key={image}
                  className={styles.thumbnail}
                  data-logo={project.images.length === 1 || undefined}
                  src={thumbnailUrl(image)}
                  alt=""
                />
              ))}
              <div>
                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.role}>{project.role}</p>
              </div>
              <p className={styles.rowTags}>{project.tags.slice(0, TAGS_ON_A_ROW).join(', ')}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
