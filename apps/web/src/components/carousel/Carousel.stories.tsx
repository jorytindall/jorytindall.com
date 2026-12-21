import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import Image from 'next/image';
import { getSanityImageUrl } from 'utils/getSanityImage';
import { images } from 'stories/fixtures';
import { Carousel } from './Carousel';

const slides = [images.jove, images.snaps, images.creativeInsights, images.figmaDom].map((img) => (
	<Image
		key={img.asset._ref}
		src={getSanityImageUrl(img) ?? ''}
		alt={img.alternativeText}
		fill
		sizes="600px"
	/>
));

const meta = {
	title: 'Components/Carousel',
	component: Carousel,
	decorators: [
		(Story) => (
			<div style={{ position: 'relative', maxWidth: 600, aspectRatio: '16 / 10' }}>
				<Story />
			</div>
		),
	],
	args: { children: slides },
} satisfies Meta<typeof Carousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Looping: Story = {
	args: { options: { loop: true } },
};

export const SingleSlide: Story = {
	name: 'Single slide (no controls)',
	args: { children: [slides[0]] },
};
