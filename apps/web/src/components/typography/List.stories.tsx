import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Item, List } from './List';

const meta = {
	title: 'Foundations/List',
	component: List,
	args: {
		type: 'ul',
		children: (
			<>
				<Item>Tokens before components</Item>
				<Item>Components before patterns</Item>
				<Item>Patterns before pages</Item>
			</>
		),
	},
	argTypes: {
		type: { control: 'inline-radio', options: ['ul', 'ol'] },
	},
} satisfies Meta<typeof List>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Unordered: Story = {};

export const Ordered: Story = {
	args: { type: 'ol' },
};
