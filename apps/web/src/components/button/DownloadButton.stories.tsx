import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { DownloadButton } from './DownloadButton';

const meta = {
	title: 'Download button',
	component: DownloadButton,
	args: {
		text: 'Download press kit',
		// A Sanity file asset id, as rich text's fileDownload block passes it.
		href: 'file-04dcef02f853b751a2fcc9b7664d727456d89b39-zip',
		className: undefined,
	},
} satisfies Meta<typeof DownloadButton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
