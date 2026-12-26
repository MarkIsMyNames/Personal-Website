import type { Meta, StoryObj } from '@storybook/react-vite';
import { fn } from 'storybook/test';
import { ImageModal } from './ImageModal';

const meta: Meta<typeof ImageModal> = {
  component: ImageModal,
  args: { imageUrl: '/NASA1.jpg', altText: 'NASA', onClose: fn(), onPrevious: null, onNext: null },
};
export default meta;

export const SingleImage: StoryObj<typeof ImageModal> = {};

export const MiddleImage: StoryObj<typeof ImageModal> = {
  args: { onPrevious: fn(), onNext: fn() },
};

export const ButtonsHovered: StoryObj<typeof ImageModal> = {
  ...MiddleImage,
  parameters: { pseudo: { hover: 'button', rootSelector: 'body' } },
};
