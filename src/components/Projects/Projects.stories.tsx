import type { Meta, StoryObj } from '@storybook/react-vite';
import { workEntries, type WorkEntry } from '../../content';
import { Projects } from './Projects';

const meta: Meta<typeof Projects> = { component: Projects };
export default meta;

export const SingleImage: StoryObj<typeof Projects> = {
  args: {
    entries: workEntries
      .filter(({ images }: WorkEntry): boolean => images.length === 1)
      .slice(0, 1),
  },
};

export const SeveralImages: StoryObj<typeof Projects> = {
  args: {
    entries: workEntries.filter(({ images }: WorkEntry): boolean => images.length > 1).slice(0, 1),
  },
};

export const ImagesHovered: StoryObj<typeof Projects> = {
  ...SeveralImages,
  parameters: { pseudo: { hover: 'button' } },
};
