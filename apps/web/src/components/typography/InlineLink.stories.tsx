import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { InlineLink } from './InlineLink';
import { Paragraph } from './Body';

const meta = {
	title: 'Inline link',
	component: InlineLink,
	args: { type: 'internal', href: '/portfolio', children: 'my portfolio', variant: 'primary' },
	argTypes: {
		type: { control: 'inline-radio', options: ['internal', 'external'] },
		variant: { control: 'inline-radio', options: ['primary', 'secondary', 'tertiary'] },
	},
} satisfies Meta<typeof InlineLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Variants: Story = {
	render: (args) => (
		<Paragraph>
			Read{' '}
			<InlineLink {...args} variant="primary">
				primary
			</InlineLink>
			,{' '}
			<InlineLink {...args} variant="secondary">
				secondary
			</InlineLink>{' '}
			and{' '}
			<InlineLink {...args} variant="tertiary">
				tertiary
			</InlineLink>{' '}
			links in body copy.
		</Paragraph>
	),
};

export const External: Story = {
	args: { type: 'external', href: 'https://www.figma.com', children: 'Figma', target: '_blank' },
};
