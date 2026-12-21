import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Icon } from './Icon';
import { icons, type IconName } from './icons';

const names = Object.keys(icons) as IconName[];

const meta = {
	title: 'Foundations/Icon',
	component: Icon,
	args: { name: names[0], size: 24 },
	argTypes: {
		name: { control: 'select', options: names },
		color: { control: 'color' },
	},
} satisfies Meta<typeof Icon>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllIcons: Story = {
	render: (args) => (
		<div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
			{names.map((name) => (
				<figure key={name} style={{ margin: 0, textAlign: 'center' }}>
					<Icon {...args} name={name} size={32} />
					<figcaption>{name}</figcaption>
				</figure>
			))}
		</div>
	),
};
