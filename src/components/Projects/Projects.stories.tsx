import type { Meta, StoryObj } from '@storybook/react-vite';
import { contentIn } from '../../content';
import { Projects } from './Projects';

const { projects } = contentIn('en');

const meta: Meta<typeof Projects> = { component: Projects };
export default meta;

export const SingleImage: StoryObj<typeof Projects> = {
  args: {
    projects: projects.filter(({ images }) => images.length === 1).slice(0, 1),
  },
};

export const SeveralImages: StoryObj<typeof Projects> = {
  args: {
    projects: projects.filter(({ images }) => images.length > 1).slice(0, 1),
  },
};

export const ImagesHovered: StoryObj<typeof Projects> = {
  ...SeveralImages,
  parameters: { pseudo: { hover: 'button' } },
};
