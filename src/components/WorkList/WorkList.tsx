import { Toggle } from '@base-ui/react/toggle';
import { ToggleGroup } from '@base-ui/react/toggle-group';
import { uniqBy } from 'es-toolkit';
import type { TFunction } from 'i18next';
import {
  parseAsString,
  useQueryStates,
  type SingleParserBuilder,
  type UseQueryStatesReturn,
} from 'nuqs';
import { useMemo, useRef, type ChangeEvent, type ReactElement, type RefObject } from 'react';
import { useTranslation } from 'react-i18next';
import { FaSearch } from 'react-icons/fa';
import { Link, useLocation, type Location } from 'react-router';
import { projectPath } from '../../config';
import type { Content, Project, Group } from '../../content';
import { thumbnailUrl } from '../../images';
import { createSearch, type Search } from '../../search';
import { button, heading } from '../../styles/shared.css';
import { useContent } from '../../useContent';
import { usePageHead } from '../../usePageHead';
import * as styles from './WorkList.css';

type TextParser = ReturnType<SingleParserBuilder<string>['withDefault']>;
type Filters = { q: TextParser; group: TextParser };

const EVERY_GROUP: string = 'all';
const FILTERS: Filters = {
  q: parseAsString.withDefault(''),
  group: parseAsString.withDefault(EVERY_GROUP),
};
const TAGS_ON_A_ROW: number = 3;

export function WorkList(): ReactElement {
  const { t }: { t: TFunction } = useTranslation();
  const { projects }: Content = useContent();
  const { search: address }: Location = useLocation();
  const [filters, setFilters]: UseQueryStatesReturn<Filters> = useQueryStates(FILTERS, {
    shallow: false,
  });
  const searchInputRef: RefObject<HTMLInputElement | null> = useRef(null);
  const search: Search = useMemo((): Search => createSearch(projects), [projects]);
  usePageHead({ title: t('profile.name'), description: t('profile.bio'), path: '' });

  const groups: Group[] = uniqBy(
    projects.map((project: Project): Group => project.group),
    ({ id }: Group): string => id,
  );
  // The address can hold anything, so a group no button stands for is ignored.
  const group: string =
    groups.some(({ id }: Group): boolean => id === filters.group) ? filters.group : EVERY_GROUP;
  const shown: readonly Project[] = search(filters.q).filter(
    (project: Project): boolean => group === EVERY_GROUP || project.group.id === group,
  );

  return (
    <>
      <h2 className={heading}>{t('work.heading')}</h2>
      <search className={styles.tools}>
        <div className={styles.searchField}>
          <FaSearch aria-hidden />
          <input
            ref={searchInputRef}
            className={styles.searchInput}
            type="search"
            aria-label={t('work.search')}
            placeholder={`${t('work.search')}…`}
            name="q"
            autoComplete="off"
            value={filters.q}
            onChange={(event: ChangeEvent<HTMLInputElement>): void => {
              void setFilters({ q: event.target.value });
            }}
          />
        </div>
        <ToggleGroup
          className={styles.groups}
          aria-label={t('work.groups')}
          value={[group]}
          onValueChange={([picked]: string[]): void => {
            const next: string = picked ?? EVERY_GROUP;
            if (next !== group) {
              void setFilters({ group: next }, { history: 'push' });
            }
          }}
        >
          {[{ id: EVERY_GROUP, name: t('work.all') }, ...groups].map(
            ({ id, name }: Group): ReactElement => (
              <Toggle
                key={id}
                value={id}
                className={button}
              >
                {name}
              </Toggle>
            ),
          )}
        </ToggleGroup>
      </search>
      <p
        className={styles.count}
        role="status"
      >
        {t('work.shown', { shown: shown.length, total: projects.length })}
      </p>
      {shown.length === 0 ?
        <div className={styles.empty}>
          <p>{t('work.empty')}</p>
          <button
            type="button"
            className={button}
            onClick={(): void => {
              void setFilters(null, { history: 'push' });
              searchInputRef.current?.focus();
            }}
          >
            {t('work.clear')}
          </button>
        </div>
      : <ul className={styles.list}>
          {shown.map((project: Project): ReactElement => (
            <li key={project.id}>
              <Link
                className={styles.row}
                to={{ pathname: `.${projectPath(project.id)}`, search: address }}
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
      }
    </>
  );
}
