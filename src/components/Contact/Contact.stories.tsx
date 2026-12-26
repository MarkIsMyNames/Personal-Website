import type { Meta, StoryObj } from '@storybook/react-vite';
import { Contact } from './Contact';

const meta: Meta<typeof Contact> = { component: Contact };
export default meta;

export const Default: StoryObj<typeof Contact> = {};

export const LinksHovered: StoryObj<typeof Contact> = { parameters: { pseudo: { hover: 'a' } } };
