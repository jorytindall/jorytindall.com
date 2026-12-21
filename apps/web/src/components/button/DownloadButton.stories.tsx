import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { DownloadButton } from './DownloadButton';

const meta = {
	title: 'Components/Download button',
	component: DownloadButton,
	args: {
		children: 'Download press kit',
		// A Sanity file asset id, as rich text's fileDownload block passes it.
		assetRef: 'file-04dcef02f853b751a2fcc9b7664d727456d89b39-zip',
	},
} satisfies Meta<typeof DownloadButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Secondary: Story = {
	args: { variant: 'secondary' },
};

export const UnresolvableReference: Story = {
	name: 'Unresolvable reference (renders nothing)',
	args: { assetRef: 'not-a-file-ref' },
};
