import { render, screen, within } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { createHead, UnheadProvider } from '@unhead/react/client';
import { createBrowserRouter, RouterProvider } from 'react-router';
import { Layout } from './components/Layout/Layout';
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

const shownTitles = () =>
  screen.queryAllByRole('heading', { level: 3 }).map((title) => title.textContent);
const filter = (name: string) => screen.getByRole('button', { name });

describe('front page', () => {
  it('narrows the list by search and group together', async () => {
    const { user } = openPage('/en');
    await user.type(screen.getByRole('searchbox'), 'python');
    await user.click(filter('Hackathons'));
    await vi.waitFor(() => {
      expect(shownTitles()).toEqual([
        'NASA Space Apps Challenge',
        'HackJunction - Finland',
        'Breaking Barriers Hackathon',
      ]);
    });
  });

  it('ignores an unknown group in the address', () => {
    openPage('/en?group=bogus');
    expect(shownTitles()).toHaveLength(8);
    expect(filter('work.all')).toHaveAttribute('aria-pressed', 'true');
  });

  it('clears everything when nothing matches', async () => {
    const { user } = openPage('/en?q=zzzzzz&group=Hackathons');
    expect(shownTitles()).toEqual([]);
    await user.click(filter('work.clear'));
    expect(screen.getByRole('searchbox')).toHaveFocus();
    await vi.waitFor(() => {
      expect(shownTitles()).toHaveLength(8);
    });
  });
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
  it('goes back to the list with its search and filters', async () => {
    const { user } = openPage('/en?q=space&group=Hackathons');
    await user.click(screen.getByRole('link', { name: /NASA/ }));
    expect(await screen.findByRole('heading', { name: /NASA/ })).toBeVisible();
    await user.click(screen.getByRole('link', { name: 'project.back' }));
    expect(await screen.findByRole('searchbox')).toHaveValue('space');
    expect(filter('Hackathons')).toHaveAttribute('aria-pressed', 'true');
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
