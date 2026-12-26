import type { Meta, StoryObj } from '@storybook/react-vite';
import { Navigation } from './Navigation';

const meta: Meta<typeof Navigation> = { component: Navigation };
export default meta;

export const Default: StoryObj<typeof Navigation> = {};

export const LinksHovered: StoryObj<typeof Navigation> = { parameters: { pseudo: { hover: 'a' } } };
