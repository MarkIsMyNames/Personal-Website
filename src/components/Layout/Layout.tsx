import { NuqsAdapter } from 'nuqs/adapters/react-router/v8';
import type { ReactElement } from 'react';
import { Outlet, ScrollRestoration, useParams } from 'react-router';
import { Profile } from '../Profile/Profile';
import * as styles from './Layout.css';

export function Layout(): ReactElement {
  const { id }: { id?: string } = useParams();
  return (
    <NuqsAdapter>
      <div
        className={styles.layout}
        data-entry={id}
      >
        <Profile />
        <main className={styles.main}>
          <Outlet />
        </main>
      </div>
      <ScrollRestoration />
    </NuqsAdapter>
  );
}
