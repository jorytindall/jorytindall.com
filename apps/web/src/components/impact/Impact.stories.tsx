import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Impact } from './Impact';

const meta = {
	title: 'Content blocks/Impact',
	component: Impact,
	args: {
		input: {
			title: 'Impact',
			impacts: [
				{ _key: 'a', value: '63%', description: 'More active users month over month' },
				{ _key: 'b', value: '22%', description: 'Growth in monthly recurring revenue' },
				{ _key: 'c', value: '85%', description: 'Task success rate in prototype tests' },
			],
		},
	},
} satisfies Meta<typeof Impact>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ValuesOnly: Story = {
	args: {
		input: {
			impacts: [
				{ _key: 'a', value: '3 brands' },
				{ _key: 'b', value: '120 components' },
			],
		},
	},
};

export const Empty: Story = {
	name: 'Empty (renders nothing)',
	args: { input: { impacts: [] } },
};
