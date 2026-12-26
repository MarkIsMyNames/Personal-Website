import { languageRoutes, type LanguageSwitcher } from '@markcom/i18n/react-router';
import { redirect, type RouteObject } from 'react-router';
import { locales } from '../i18n/locales';
import { Home } from '../screens/Home/Home';

const ROOT_PATH: string = '/';
const PARENT_PATH: string = '..';

export function appRoutes(
  i18n: LanguageSwitcher,
  languages: readonly string[],
  root: HTMLElement,
): RouteObject[] {
  return languageRoutes({
    locales,
    i18n,
    rootPath: ROOT_PATH,
    preferredLanguages: (): readonly string[] => languages,
    documentElement: root,
    layout: null,
    children: [
      { index: true, Component: Home },
      {
        path: '*',
        loader: (): Response => redirect(PARENT_PATH),
      },
    ],
  });
}
