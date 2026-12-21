import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Badge } from './index';

const meta = {
	title: 'Data display/Badge',
	component: Badge,
	args: { children: 'Design systems', variant: 'primary' },
	argTypes: {
		variant: {
			control: 'inline-radio',
			options: ['primary', 'secondary', 'tertiary', 'inverse'],
		},
	},
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Secondary: Story = { args: { variant: 'secondary' } };
export const Tertiary: Story = { args: { variant: 'tertiary' } };
export const Inverse: Story = { args: { variant: 'inverse' } };

export const AllVariants: Story = {
	render: () => (
		<div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
			<Badge variant="primary">Primary</Badge>
			<Badge variant="secondary">Secondary</Badge>
			<Badge variant="tertiary">Tertiary</Badge>
			<Badge variant="inverse">Inverse</Badge>
		</div>
	),
};
