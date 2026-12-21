import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { FigmaEmbed } from './FigmaEmbed';

const meta = {
	title: 'Content blocks/Figma embed',
	component: FigmaEmbed,
	parameters: {
		docs: {
			description: {
				component:
					'Paste any figma.com share link into `input.figmaUrl` to preview it. The placeholder link below is not a real file, so Figma shows its own not-found screen inside the frame.',
			},
		},
	},
	args: {
		input: {
			title: 'Component library',
			description: 'The working file for the site’s components.',
			figmaUrl: 'https://www.figma.com/design/abc123/Example-File',
		},
	},
} satisfies Meta<typeof FigmaEmbed>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutCaption: Story = {
	args: { input: { figmaUrl: 'https://www.figma.com/design/abc123/Example-File' } },
};

export const InvalidUrl: Story = {
	name: 'Invalid URL (renders nothing)',
	args: { input: { title: 'Not Figma', figmaUrl: 'https://example.com/design/abc123' } },
};
