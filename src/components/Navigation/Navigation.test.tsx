import { fireEvent, render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { Navigation } from './Navigation';

function scrollTo(y: number) {
  vi.stubGlobal('scrollY', y);
  fireEvent.scroll(window);
}

const bar = () => screen.getByRole('navigation', { name: 'navigation.ariaLabels.nav' });

describe('Navigation', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it('links to every section', () => {
    render(<Navigation />);
    const links = screen.getAllByRole('link', { name: 'navigation.ariaLabels.link' });
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '#top',
      '#skills',
      '#projects',
      '#contact',
    ]);
  });

  it('hides on scrolling down and shows again on scrolling up', () => {
    render(<Navigation />);
    scrollTo(300);
    expect(bar()).toHaveAttribute('data-hidden');
    scrollTo(200);
    expect(bar()).not.toHaveAttribute('data-hidden');
  });

  it('stays shown near the top of the page', () => {
    render(<Navigation />);
    scrollTo(9);
    expect(bar()).not.toHaveAttribute('data-hidden');
  });

  it('stays shown while a clicked link scrolls the page, then hides again', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    const user = userEvent.setup({ advanceTimers: vi.advanceTimersByTime });
    render(<Navigation />);
    const [, skillsLink] = screen.getAllByRole('link', { name: 'navigation.ariaLabels.link' });
    assert(skillsLink);
    await user.click(skillsLink);
    scrollTo(300);
    expect(bar()).not.toHaveAttribute('data-hidden');
    vi.advanceTimersByTime(1000);
    scrollTo(400);
    expect(bar()).toHaveAttribute('data-hidden');
  });
});
