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
  it('narrows the list by search, group and tags together', async () => {
    const { user } = openPage('/en');
    await user.click(filter('Hackathons'));
    await user.click(filter('Cybersecurity'));
    await vi.waitFor(() => {
      expect(shownTitles()).toEqual(['Breaking Barriers Hackathon', 'Hack Europe']);
    });
    await user.type(screen.getByRole('searchbox'), 'phishing');
    await vi.waitFor(() => {
      expect(shownTitles()).toEqual(['Breaking Barriers Hackathon']);
    });
  });

  it('shows only projects that have every chosen tag', () => {
    openPage('/en?tags=Ruby,Cybersecurity');
    expect(shownTitles()).toEqual(['Hack Europe']);
  });

  it('ignores an unknown group and tag in the address', () => {
    openPage('/en?group=bogus&tags=bogus');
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
