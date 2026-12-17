import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Badge } from './index';

const meta = {
	title: 'Data display/Badge',
	component: Badge,
	args: { text: 'Design systems', type: 'primary' },
	argTypes: {
		type: {
			control: 'inline-radio',
			options: ['primary', 'secondary', 'tertiary', 'inverse'],
		},
	},
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};
export const Secondary: Story = { args: { type: 'secondary' } };
export const Tertiary: Story = { args: { type: 'tertiary' } };
export const Inverse: Story = { args: { type: 'inverse' } };

export const AllTypes: Story = {
	render: () => (
		<div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
			<Badge text="Primary" type="primary" />
			<Badge text="Secondary" type="secondary" />
			<Badge text="Tertiary" type="tertiary" />
			<Badge text="Inverse" type="inverse" />
		</div>
	),
};
