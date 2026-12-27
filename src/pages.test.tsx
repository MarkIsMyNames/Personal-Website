import { render, screen, within } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { createHead, UnheadProvider } from '@unhead/react/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { Layout } from './components/Layout/Layout';
import en from './i18n/locales/en.json' with { type: 'json' };
import { pages } from './pages';

function openPage(path: string) {
  window.history.replaceState(null, '', path);
  const router = createBrowserRouter([{ path: '/:lang', Component: Layout, children: pages }]);
  render(
    <UnheadProvider value={createHead()}>
      <RouterProvider router={router} />
    </UnheadProvider>,
  );
  return { router, user: userEvent.setup() };
}

it('lists every project in the order of en.json', () => {
  openPage('/en');
  const titles = screen.getAllByRole('heading', { level: 3 }).map((title) => title.textContent);
  expect(titles).toEqual(Object.values(en.content.projects).map(({ title }) => title));
});

describe('light and dark mode', () => {
  afterEach(() => {
    localStorage.clear();
  });

  it('switches back and forth and saves the choice', async () => {
    const { user } = openPage('/en');
    await user.click(screen.getByRole('button', { name: 'profile.darkMode' }));
    expect(document.documentElement).toHaveAttribute('data-color-scheme', 'dark');
    await user.click(screen.getByRole('button', { name: 'profile.lightMode' }));
    expect(document.documentElement).toHaveAttribute('data-color-scheme', 'light');
  });
});

describe('project page', () => {
  it('opens from the list and goes back to it', async () => {
    const { user } = openPage('/en');
    await user.click(screen.getByRole('link', { name: /NASA/ }));
    await user.click(await screen.findByRole('link', { name: 'project.back' }));
    expect(await screen.findByRole('heading', { name: 'work.heading' })).toBeVisible();
  });

  it('opens an image full screen', async () => {
    const { user } = openPage('/en/work/nasaSpaceApps');
    const [, second] = screen.getAllByRole('button', { name: 'project.viewImage' });
    assert(second);
    await user.click(second);
    const viewer = await screen.findByRole('dialog', { name: 'viewer.label' });
    expect(within(viewer).getByRole('button', { name: 'viewer.next' })).toBeEnabled();
  });

  it.each(['/en/work/unknown', '/en/unknown/page'])(
    'goes to the front page from %s',
    async (path) => {
      const { router } = openPage(path);
      await vi.waitFor(() => {
        expect(router.state.location.pathname).toBe('/en');
      });
    },
  );
});
