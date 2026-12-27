import type { Meta, StoryObj } from '@storybook/react-vite';
import { Bio } from './Bio';

const meta: Meta<typeof Bio> = { component: Bio };
export default meta;

export const Default: StoryObj<typeof Bio> = {};
