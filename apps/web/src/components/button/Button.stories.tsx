import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { fn } from 'storybook/test';
import { Button } from './Button';
import { ButtonGroup } from './ButtonGroup';
import { TextArrow } from './TextArrow';

const meta = {
	title: 'Actions/Button',
	component: Button,
	args: {
		children: 'Get in touch',
		variant: 'primary',
		size: 'default',
		onClick: fn(),
	},
	argTypes: {
		variant: { control: 'inline-radio', options: ['primary', 'secondary', 'inverse'] },
		size: { control: 'inline-radio', options: ['small', 'default', 'large'] },
	},
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {};

export const Secondary: Story = {
	args: { variant: 'secondary' },
};

export const Inverse: Story = {
	args: { variant: 'inverse' },
	globals: { theme: 'dark' },
};

export const Sizes: Story = {
	render: (args) => (
		<ButtonGroup>
			<Button {...args} size="small">
				Small
			</Button>
			<Button {...args} size="default">
				Default
			</Button>
			<Button {...args} size="large">
				Large
			</Button>
		</ButtonGroup>
	),
};

export const AsLink: Story = {
	args: { href: '/portfolio', children: 'View portfolio' },
};

export const FullWidth: Story = {
	args: { isFullWidth: true },
};

export const Disabled: Story = {
	args: { disabled: true },
};

export const WithTextArrow: Story = {
	name: 'Text arrow',
	render: () => (
		<ButtonGroup>
			<TextArrow style="primary">Primary</TextArrow>
			<TextArrow style="neutral">Neutral</TextArrow>
			<TextArrow style="dark">Dark</TextArrow>
		</ButtonGroup>
	),
};
