import type { Meta, StoryObj } from '@storybook/react-vite';
import { Contact } from '../Contact/Contact';
import { Navigation } from './Navigation';

const meta: Meta<typeof Navigation> = {
  component: Navigation,
  // The screenshot test waits for something visible on the page the bar floats over.
  render: () => (
    <>
      <Navigation />
      <Contact />
    </>
  ),
};
export default meta;

export const Default: StoryObj<typeof Navigation> = {};

export const LinksHovered: StoryObj<typeof Navigation> = {
  parameters: { pseudo: { hover: 'nav a' } },
};
