import type { LanguageSwitcher } from '@markcom/i18n/react-router';
import { render, screen, waitFor } from '@testing-library/react';
import { createHead, UnheadProvider } from '@unhead/react/client';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { appRoutes } from './router';

const fakeI18n: LanguageSwitcher = { changeLanguage: () => Promise.resolve() };

function openPath(path: string, languages: readonly string[] = ['en']) {
  const root = document.createElement('html');
  const router = createMemoryRouter(appRoutes(fakeI18n, languages, root), {
    initialEntries: [path],
  });
  render(
    <UnheadProvider value={createHead()}>
      <RouterProvider router={router} />
    </UnheadProvider>,
  );
  return { root, router };
}

describe('app routes', () => {
  it('redirects the root to the preferred language and sets the page language', async () => {
    const { root, router } = openPath('/', ['pl', 'fr-CA']);
    await screen.findByRole('main');
    expect(router.state.location.pathname).toBe('/fr');
    expect(root.lang).toBe('fr');
  });

  it.each([
    ['/xx', '/en'],
    ['/de/unknown/page', '/de'],
  ])('redirects %s to %s', async (from, to) => {
    const { router } = openPath(from);
    await waitFor(() => {
      expect(router.state.location.pathname).toBe(to);
    });
  });
});
