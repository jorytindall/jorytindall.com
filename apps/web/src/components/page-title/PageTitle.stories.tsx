import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { PageTitle } from './PageTitle';

const meta = {
	title: 'Sections/Page title',
	component: PageTitle,
	args: { title: 'Portfolio', megaTitle: 'Design systems that scale' },
} satisfies Meta<typeof PageTitle>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const TitleOnly: Story = {
	args: { megaTitle: undefined },
};

export const MegaTitleOnly: Story = {
	args: { title: undefined },
};
