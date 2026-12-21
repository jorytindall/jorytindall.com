import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Blockquote } from './index';

const meta = {
	title: 'Content blocks/Blockquote',
	component: Blockquote,
	args: { children: 'Good design is as little design as possible.' },
} satisfies Meta<typeof Blockquote>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Long: Story = {
	args: {
		children:
			'A design system is never finished. It is a living product that serves the products built with it, and it needs the same care: an owner, a roadmap, and a way to hear from the people who use it.',
	},
};
