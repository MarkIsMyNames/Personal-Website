import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import type { WorkEntry } from '../../content';
import { Projects } from './Projects';

const entry: WorkEntry = {
  title: 'work.kepler.title',
  role: 'work.kepler.role',
  description: 'work.kepler.description',
  highlights: [],
  tags: ['tags.python'],
  images: ['/first.jpg', '/second.jpg', '/last.jpg'],
};

const dialog = () => screen.getByRole('dialog', { name: 'imageModal.ariaLabels.modal' });
const shownImage = () =>
  screen.getByRole('img', { name: 'imageModal.ariaLabels.image' }).getAttribute('src');
const button = (name: 'close' | 'next' | 'previous') =>
  screen.queryByRole('button', { name: `imageModal.ariaLabels.${name}` });

async function openImage(index: number, images: readonly string[] = entry.images) {
  const user = userEvent.setup();
  render(<Projects entries={[{ ...entry, images }]} />);
  const image = screen.getAllByRole('button', { name: 'projects.ariaLabels.viewImage' }).at(index);
  assert(image);
  await user.click(image);
  await waitFor(() => {
    expect(button('close')).toHaveFocus();
  });
  return user;
}

function swipe(fromX: number, toX: number) {
  fireEvent.pointerDown(dialog(), { clientX: fromX });
  fireEvent.pointerUp(dialog(), { clientX: toX });
}

describe('Projects', () => {
  it('shows the text and tags of an entry', () => {
    render(<Projects entries={[entry]} />);
    expect(screen.getByRole('heading', { name: 'work.kepler.title' })).toBeVisible();
    expect(screen.getByText('work.kepler.role')).toBeVisible();
    expect(screen.getByText('work.kepler.description')).toBeVisible();
    expect(screen.getByText('tags.python')).toBeVisible();
  });

  it('opens the clicked image', async () => {
    await openImage(1);
    expect(shownImage()).toBe('/second.jpg');
  });

  it('steps through the images with the buttons', async () => {
    const user = await openImage(0);
    const next = button('next');
    assert(next);
    await user.click(next);
    expect(shownImage()).toBe('/second.jpg');
    const previous = button('previous');
    assert(previous);
    await user.click(previous);
    expect(shownImage()).toBe('/first.jpg');
  });

  it('steps through the images with the arrow keys and stops at both ends', async () => {
    const user = await openImage(1);
    await user.keyboard('{ArrowRight}{ArrowRight}');
    expect(shownImage()).toBe('/last.jpg');
    await user.keyboard('{ArrowLeft}{ArrowLeft}{ArrowLeft}');
    expect(shownImage()).toBe('/first.jpg');
  });

  it.each([
    ['left', 300, 250, '/last.jpg'],
    ['right', 250, 300, '/first.jpg'],
    ['too little', 300, 251, '/second.jpg'],
  ])('handles a swipe %s', async (_direction, fromX, toX, expected) => {
    await openImage(1);
    swipe(fromX, toX);
    expect(shownImage()).toBe(expected);
  });

  it('offers no other image where there is none', async () => {
    await openImage(0, ['/only.jpg']);
    expect(button('next')).toBeNull();
    expect(button('previous')).toBeNull();
  });

  it.each([
    [
      'the close button',
      () => {
        const close = button('close');
        assert(close);
        return close;
      },
    ],
    ['the background', dialog],
  ])('closes on clicking %s', async (_name, target) => {
    const user = await openImage(0);
    await user.click(target());
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });

  it('closes on Escape', async () => {
    const user = await openImage(0);
    await user.keyboard('{Escape}');
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });
});
