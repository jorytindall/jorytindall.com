import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { block } from 'stories/fixtures';
import { Banner } from './Banner';

const meta = {
	title: 'Content blocks/Banner',
	component: Banner,
	parameters: { layout: 'fullscreen' },
	args: {
		title: 'New Album Coming Soon!',
		content: [
			block([
				'New music from Left Coast is on the way! Sign up for my newsletter to stay up to date!',
			]),
		],
		link: { type: 'customInternal', customLink: '/music' },
	},
} satisfies Meta<typeof Banner>;

export default meta;
type Story = StoryObj<typeof meta>;

export const InternalLink: Story = {
	args: {
		link: { type: 'internal', internalLink: { _type: 'musicProject', slug: 'left-coast' } },
	},
};

export const CustomInternalLink: Story = {};

export const ExternalLink: Story = {
	args: {
		link: { type: 'external', externalLink: 'https://open.spotify.com', target: '_blank' },
	},
};
