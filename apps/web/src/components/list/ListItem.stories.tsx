import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Paragraph } from 'components/typography';
import { ListItem } from './list-item';

const meta = {
	title: 'Components/List item',
	component: ListItem,
	args: {
		title: 'Figma, the DOM, and You!',
		children: <Paragraph collapse>Config 2023 · San Francisco</Paragraph>,
	},
} satisfies Meta<typeof ListItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Linked: Story = {
	args: { link: '/speaking/figma-the-dom-and-you' },
};

export const Static: Story = {};

export const TitleOnly: Story = {
	args: { children: undefined, link: '/blog/a-post' },
};
