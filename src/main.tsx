import './styles/global.css';
import { CSPProvider } from '@base-ui/react/csp-provider';
import { createI18n } from '@markcom/i18n/i18next';
import { createHead, UnheadProvider } from '@unhead/react/client';
import type { i18n as I18next } from 'i18next';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { appRoutes } from './app/router';
import { ROOT_ELEMENT_ID } from './config';
import { locales } from './i18n/locales';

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
            appRoutes(i18n, navigator.languages, document.documentElement),
          )}
        />
      </UnheadProvider>
    </CSPProvider>
  </StrictMode>,
);
