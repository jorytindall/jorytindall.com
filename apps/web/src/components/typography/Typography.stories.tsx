import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Headline } from './Headline';
import { Code, Paragraph } from './Body';

const meta = {
	title: 'Foundations/Typography',
	component: Headline,
	args: {
		children: 'Designer, saxophone artist, educator',
		tag: 'h2',
	},
	argTypes: {
		size: {
			control: 'select',
			options: [undefined, 'mega', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
		},
		tag: { control: 'select', options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p'] },
		color: { control: 'inline-radio', options: [undefined, 'primary', 'secondary', 'light'] },
	},
} satisfies Meta<typeof Headline>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const HeadlineScale: Story = {
	render: () => (
		<div>
			<Headline tag="p" size="mega">
				Mega
			</Headline>
			<Headline tag="h1">Headline 1</Headline>
			<Headline tag="h2">Headline 2</Headline>
			<Headline tag="h3">Headline 3</Headline>
			<Headline tag="h4">Headline 4</Headline>
			<Headline tag="h5">Headline 5</Headline>
			<Headline tag="h6">Headline 6</Headline>
		</div>
	),
};

export const Colors: Story = {
	render: () => (
		<div>
			<Headline tag="h3" color="primary">
				Primary
			</Headline>
			<Headline tag="h3" color="secondary">
				Secondary
			</Headline>
			<div style={{ background: 'var(--color-core-neutral-600)', padding: '0 1rem' }}>
				<Headline tag="h3" color="light">
					Light, for dark surfaces
				</Headline>
			</div>
		</div>
	),
};

export const Body: Story = {
	render: () => (
		<div style={{ maxWidth: '40rem' }}>
			<Paragraph variant="lead">
				Lead paragraph. Used for the opening line of a page or case study.
			</Paragraph>
			<Paragraph variant="primary">
				Primary paragraph. The default body copy across the site, set in the body font stack
				with the body type scale from the tokens package.
			</Paragraph>
			<Paragraph variant="secondary">
				Secondary paragraph, for supporting text and captions. Inline code looks like{' '}
				<Code>pnpm tokens:build</Code>.
			</Paragraph>
		</div>
	),
};
