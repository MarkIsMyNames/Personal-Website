import type { Meta, StoryObj } from '@storybook/react-vite';
import { createHead, UnheadProvider } from '@unhead/react/client';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { Layout } from './components/Layout/Layout';
import { pages } from './pages';

const meta: Meta<{ path: string }> = {
  title: 'Pages',
  parameters: { layout: 'fullscreen' },
  render: ({ path }) => (
    <UnheadProvider value={createHead()}>
      <RouterProvider
        router={createMemoryRouter([{ path: '/:lang', Component: Layout, children: pages }], {
          initialEntries: [path],
        })}
      />
    </UnheadProvider>
  ),
};
export default meta;

type Story = StoryObj<{ path: string }>;

export const Front: Story = { args: { path: '/en' } };

export const Filtered: Story = { args: { path: '/en?group=Hackathons&tags=Cybersecurity' } };

export const NothingFound: Story = { args: { path: '/en?q=zzzzzz' } };

export const Hovered: Story = { ...Front, parameters: { pseudo: { hover: ['main a', 'button'] } } };

export const SeveralImages: Story = { args: { path: '/en/work/nasaSpaceApps' } };

export const SingleImage: Story = { args: { path: '/en/work/susquehanna' } };
