import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { AvatarLink } from './AvatarLink';

const meta = {
	title: 'Components/AvatarLink',
	component: AvatarLink,
	args: { size: 60 },
} satisfies Meta<typeof AvatarLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Large: Story = {
	args: { size: 120 },
};
