import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { images } from 'stories/fixtures';
import { BlogTitle } from './BlogTitle';

const meta = {
	title: 'Sections/Blog title',
	component: BlogTitle,
	args: {
		title: 'Architecting a composable style API with Figma and Stitches',
		featuredImage: images.blogStitches,
		categories: [{ name: 'CSS' }, { name: 'Figma' }, { name: 'Design Systems' }] as never,
	},
} satisfies Meta<typeof BlogTitle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
