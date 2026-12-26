import type { Meta, StoryObj } from '@storybook/react-vite';
import { skills } from '../../content';
import { Skills } from './Skills';

const meta: Meta<typeof Skills> = { component: Skills, args: { skills } };
export default meta;

export const Default: StoryObj<typeof Skills> = {};

export const CardsHovered: StoryObj<typeof Skills> = { parameters: { pseudo: { hover: 'li' } } };
