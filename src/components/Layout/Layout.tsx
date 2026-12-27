import type { TFunction } from 'i18next';
import { NuqsAdapter } from 'nuqs/adapters/react-router/v8';
import type { ReactElement } from 'react';
import { useTranslation } from 'react-i18next';
import { Outlet, ScrollRestoration, useParams } from 'react-router';
import { Profile } from '../Profile/Profile';
import * as styles from './Layout.css';

const MAIN_ID: string = 'main-content';
// Lets the skip link focus main content without adding it to the tab order.
const FOCUSABLE_BY_LINK: number = -1;

export function Layout(): ReactElement {
  const { t }: { t: TFunction } = useTranslation();
  const { id }: { id?: string } = useParams();
  return (
    <NuqsAdapter>
      <div
        className={styles.layout}
        data-entry={id}
      >
        <a
          className={styles.skipLink}
          href={`#${MAIN_ID}`}
        >
          {t('common.skipToContent')}
        </a>
        <Profile />
        <main
          id={MAIN_ID}
          tabIndex={FOCUSABLE_BY_LINK}
          className={styles.main}
        >
          <Outlet />
        </main>
      </div>
      <ScrollRestoration />
    </NuqsAdapter>
  );
}
