import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { RichTextWrapper } from 'components/layout';
import { block, richText, tracks } from 'stories/fixtures';
import { RichText } from './RichText';
import { RichTextImage } from './RichTextImage';

const meta = {
	title: 'Content blocks/Rich text',
	component: RichText,
	decorators: [
		(Story) => (
			<RichTextWrapper collapse>
				<Story />
			</RichTextWrapper>
		),
	],
	args: { value: richText.kitchenSink },
} satisfies Meta<typeof RichText>;

export default meta;
type Story = StoryObj<typeof meta>;

/** Every block style, mark and custom block that rich-text/Components.tsx renders. */
export const KitchenSink: Story = {};

export const Paragraph: Story = {
	args: { value: richText.paragraph },
};

export const EmbeddedMedia: Story = {
	name: 'Embedded playlist, video and download',
	args: {
		value: [
			block(['Playlist, video and file download blocks.']),
			{ _type: 'playlist', _key: 'playlist', tracks },
			{
				_type: 'video',
				_key: 'video',
				source: 'youTube',
				youTubeId: 'dQw4w9WgXcQ',
				title: 'Video',
			},
			{
				_type: 'fileDownload',
				_key: 'download',
				text: 'Download press kit',
				file: { asset: { _ref: 'file-04dcef02f853b751a2fcc9b7664d727456d89b39-zip' } },
			},
		],
	},
};

export const Image: StoryObj<typeof RichTextImage> = {
	name: 'Image block',
	render: () => (
		<RichTextImage
			value={{
				asset: { _ref: 'image-98a495c4cd8e652748e7ef5a403defca873b0be9-2000x1250-jpg' },
				alternativeText: 'Jove Design System',
				caption: 'An image dropped into rich text, with its caption.',
			}}
		/>
	),
};
