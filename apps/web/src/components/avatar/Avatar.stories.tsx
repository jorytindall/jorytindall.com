import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Avatar } from './index';

const meta = {
	title: 'Components/Avatar',
	component: Avatar,
	args: { width: 60, height: 60 },
} satisfies Meta<typeof Avatar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Large: Story = {
	args: { width: 120, height: 120 },
};
