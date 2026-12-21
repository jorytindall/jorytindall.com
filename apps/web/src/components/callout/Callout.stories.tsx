import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Paragraph } from 'components/typography';
import { Callout } from './Callout';

const meta = {
	title: 'Content blocks/Callout',
	component: Callout,
	args: {
		headline: 'Heads up',
		subtitle: 'A short supporting line under the headline.',
		children: (
			<Paragraph collapse>
				Callouts hold a note that sits apart from the surrounding body copy.
			</Paragraph>
		),
	},
} satisfies Meta<typeof Callout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const HeadlineOnly: Story = {
	args: { subtitle: undefined },
};

export const BodyOnly: Story = {
	args: { headline: undefined, subtitle: undefined },
};
