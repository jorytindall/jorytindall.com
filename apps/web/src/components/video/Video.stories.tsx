import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Video } from './index';

const meta = {
	title: 'Content blocks/Video',
	component: Video,
	args: { source: 'youTube', youTubeId: 'dQw4w9WgXcQ', title: 'A YouTube video' },
	argTypes: {
		source: { control: 'inline-radio', options: ['youTube', 'mux'] },
	},
} satisfies Meta<typeof Video>;

export default meta;
type Story = StoryObj<typeof meta>;

export const YouTube: Story = {};

export const UnsupportedSource: Story = {
	args: { source: 'mux' },
};
