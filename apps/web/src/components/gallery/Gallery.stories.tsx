import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { galleryImages, images } from 'stories/fixtures';
import { Gallery } from './Gallery';
import { GalleryItem } from './GalleryItem';
import { FullWidthImage } from './FullWidthImage';

const meta = {
	title: 'Content blocks/Gallery',
	component: Gallery,
	args: {
		input: { _key: 'gallery', columns: '2', images: galleryImages },
	},
	argTypes: {
		input: { control: 'object' },
	},
} satisfies Meta<typeof Gallery>;

export default meta;
type Story = StoryObj<typeof meta>;

export const TwoColumns: Story = {};

export const ThreeColumns: Story = {
	args: { input: { _key: 'gallery-3', columns: '3', images: galleryImages } },
};

export const SingleColumn: Story = {
	args: { input: { _key: 'gallery-1', columns: '1', images: galleryImages.slice(0, 2) } },
};

export const Item: StoryObj<typeof GalleryItem> = {
	name: 'Gallery item',
	render: () => (
		<div style={{ maxWidth: 400 }}>
			<GalleryItem
				key="item"
				image={images.jove as never}
				altText={images.jove.alternativeText}
				caption="A caption under the image"
			/>
		</div>
	),
};

export const FullWidth: StoryObj<typeof FullWidthImage> = {
	name: 'Full-width image',
	parameters: { layout: 'fullscreen' },
	render: () => (
		<FullWidthImage
			input={{ image: images.snaps, alternativeText: images.snaps.alternativeText }}
		/>
	),
};
