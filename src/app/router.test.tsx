import type { LanguageSwitcher } from '@markcom/i18n/react-router';
import { render, screen } from '@testing-library/react';
import { createHead, UnheadProvider } from '@unhead/react/client';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { appRoutes } from './router';

const fakeI18n: LanguageSwitcher = { changeLanguage: () => Promise.resolve() };

describe('app routes', () => {
  it("redirects an unknown page to its language's front page", async () => {
    const router = createMemoryRouter(appRoutes(fakeI18n, ['en'], document.createElement('html')), {
      initialEntries: ['/de/unknown/page'],
    });
    render(
      <UnheadProvider value={createHead()}>
        <RouterProvider router={router} />
      </UnheadProvider>,
    );
    expect(await screen.findByRole('main')).toBeVisible();
    expect(router.state.location.pathname).toBe('/de');
  });
});
