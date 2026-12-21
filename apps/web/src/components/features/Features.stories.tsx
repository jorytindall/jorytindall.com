import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { images } from 'stories/fixtures';
import { Features } from './Features';
import { FeatureItem } from './FeatureItem';

const featureItems = [
	{
		title: 'Token pipeline',
		description: 'One source of truth for color, type and spacing, built for web and Figma.',
		image: images.jove,
	},
	{
		title: 'Component library',
		description: 'Accessible React components with documented variants.',
		image: images.creativeInsights,
	},
	{
		title: 'Education',
		description: 'Workshops that get designers and engineers speaking the same language.',
		image: images.figmaDom,
	},
];

const meta = {
	title: 'Content blocks/Features',
	component: Features,
	args: {
		input: { _key: 'features', featureItems: featureItems as never },
	},
} satisfies Meta<typeof Features>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutImages: Story = {
	args: {
		input: {
			_key: 'features',
			featureItems: featureItems.map(({ image: _image, ...rest }) => rest) as never,
		},
	},
};

export const SingleItem: StoryObj<typeof FeatureItem> = {
	render: () => <FeatureItem {...featureItems[0]} />,
};
