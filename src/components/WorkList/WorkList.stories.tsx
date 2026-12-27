import type { Meta, StoryObj } from '@storybook/react-vite';
import { createHead, UnheadProvider } from '@unhead/react/client';
import { NuqsTestingAdapter } from 'nuqs/adapters/testing';
import { MemoryRouter } from 'react-router';
import { WorkList } from './WorkList';

const meta: Meta<{ address: string }> = {
  title: 'WorkList',
  render: ({ address }) => (
    <UnheadProvider value={createHead()}>
      <MemoryRouter>
        <NuqsTestingAdapter searchParams={address}>
          <WorkList />
        </NuqsTestingAdapter>
      </MemoryRouter>
    </UnheadProvider>
  ),
};
export default meta;

type Story = StoryObj<{ address: string }>;

export const Filtered: Story = { args: { address: '?group=Hackathons&tags=Cybersecurity' } };

export const NothingFound: Story = { args: { address: '?q=zzzzzz' } };
