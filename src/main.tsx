import './styles/global.css';
import { CSPProvider } from '@base-ui/react/csp-provider';
import { createI18n } from '@markcom/i18n/i18next';
import { languageRoutes } from '@markcom/i18n/react-router';
import { createHead, UnheadProvider } from '@unhead/react/client';
import type { i18n as I18next } from 'i18next';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, redirect, RouterProvider } from 'react-router';
import { ROOT_ELEMENT_ID } from './config';
import { locales } from './i18n/locales';
import { Home } from './screens/Home/Home';

const ROOT_PATH: string = '/';
const PARENT_PATH: string = '..';

const i18n: I18next = await createI18n(locales);
const rootElement: HTMLElement | null = document.getElementById(ROOT_ELEMENT_ID);
if (rootElement === null) {
  throw new Error(`index.html has no #${ROOT_ELEMENT_ID} element`);
}
createRoot(rootElement).render(
  <StrictMode>
    <CSPProvider disableStyleElements>
      <UnheadProvider value={createHead()}>
        <RouterProvider
          router={createBrowserRouter(
            languageRoutes({
              locales,
              i18n,
              rootPath: ROOT_PATH,
              preferredLanguages: (): readonly string[] => navigator.languages,
              documentElement: document.documentElement,
              layout: null,
              children: [
                { index: true, Component: Home },
                { path: '*', loader: (): Response => redirect(PARENT_PATH) },
              ],
            }),
          )}
        />
      </UnheadProvider>
    </CSPProvider>
  </StrictMode>,
);
