import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Badge } from 'components/badge';
import { Headline, Paragraph } from 'components/typography';
import { getSanityImageUrl } from 'utils/getSanityImage';
import { images } from 'stories/fixtures';
import { BentoBox } from './BentoBox';
import { BentoItem } from './BentoItem';

const imageSrc = getSanityImageUrl(images.jove) ?? undefined;
const carousel = [images.jove, images.snaps, images.creativeInsights].map((img) => ({
	src: getSanityImageUrl(img) ?? '',
	alt: img.alternativeText,
}));

const meta = {
	title: 'Layout/Bento',
	component: BentoItem,
	decorators: [
		(Story) => (
			<BentoBox isFullBleed={false}>
				<Story />
			</BentoBox>
		),
	],
	args: {
		size: 'medium',
		padding: 'large',
		gap: 'medium',
		background: 'tertiary',
		children: (
			<>
				<Headline tag="h3" size="h4" collapse>
					Design system rebrand
				</Headline>
				<Paragraph collapse>A bento item holds any content.</Paragraph>
			</>
		),
	},
	argTypes: {
		background: {
			control: 'select',
			options: [undefined, 'primary', 'secondary', 'tertiary', 'light', 'dark'],
		},
		size: { control: 'select', options: ['small', 'medium', 'large', 'x-large', 'full'] },
		padding: { control: 'select', options: ['none', 'small', 'medium', 'large', 'x-large'] },
		gap: {
			control: 'select',
			options: [undefined, 'none', 'small', 'medium', 'large', 'x-large'],
		},
		imagePosition: { control: 'inline-radio', options: ['top', 'bottom'] },
	},
} satisfies Meta<typeof BentoItem>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Backgrounds: Story = {
	render: (args) => (
		<>
			{(['primary', 'secondary', 'tertiary', 'light', 'dark'] as const).map((background) => (
				<BentoItem {...args} key={background} size="small" background={background}>
					<Headline tag="h3" size="h5" collapse>
						{background}
					</Headline>
				</BentoItem>
			))}
		</>
	),
};

export const Sizes: Story = {
	render: (args) => (
		<>
			{(['small', 'medium', 'large', 'x-large', 'full'] as const).map((size) => (
				<BentoItem {...args} key={size} size={size}>
					<Headline tag="h3" size="h5" collapse>
						{size}
					</Headline>
				</BentoItem>
			))}
		</>
	),
};

export const WithImage: Story = {
	args: {
		image: imageSrc,
		altText: images.jove.alternativeText,
		imageSizes: '33vw',
	},
};

export const ImageBottom: Story = {
	args: { ...WithImage.args, imagePosition: 'bottom' },
};

export const WithCarousel: Story = {
	args: { images: carousel, imageSizes: '33vw' },
};

export const Interactive: Story = {
	args: {
		isInteractive: true,
		href: '/portfolio/design-system-rebrand-for-jove',
		image: imageSrc,
		altText: images.jove.alternativeText,
		imageSizes: '33vw',
		children: (
			<>
				<Headline tag="h3" size="h4" color="secondary" collapse>
					Design system rebrand for Jove
				</Headline>
				<Badge variant="inverse">Jove</Badge>
			</>
		),
	},
};
