import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { footerLinks, socialLinks } from 'stories/fixtures';
import { Footer } from './footer';

const meta = {
	title: 'Sections/Footer',
	component: Footer,
	parameters: { layout: 'fullscreen' },
	args: { internalLinks: footerLinks, socialLinks },
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
