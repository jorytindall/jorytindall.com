import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Paragraph } from 'components/typography';
import { Tabs } from './Tabs';
import { TabsList } from './TabsList';
import { TabsTrigger } from './TabsTrigger';
import { TabsContent } from './TabsContent';

const tabs = [
	{ value: 'research', label: 'Research', body: 'Interviews, audits and a component inventory.' },
	{ value: 'design', label: 'Design', body: 'Tokens, components and documentation in Figma.' },
	{ value: 'build', label: 'Build', body: 'React components, tested and published.' },
];

const meta = {
	title: 'Components/Tabs',
	component: Tabs,
	args: {
		defaultValue: 'research',
		orientation: 'horizontal',
		activationMode: 'automatic',
		children: (
			<>
				<TabsList>
					{tabs.map((tab) => (
						<TabsTrigger key={tab.value} value={tab.value}>
							{tab.label}
						</TabsTrigger>
					))}
				</TabsList>
				{tabs.map((tab) => (
					<TabsContent key={tab.value} value={tab.value}>
						<Paragraph>{tab.body}</Paragraph>
					</TabsContent>
				))}
			</>
		),
	},
	argTypes: {
		orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
		activationMode: { control: 'inline-radio', options: ['automatic', 'manual'] },
	},
} satisfies Meta<typeof Tabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const DisabledTab: Story = {
	args: {
		children: (
			<>
				<TabsList>
					<TabsTrigger value="research">Research</TabsTrigger>
					<TabsTrigger value="design" disabled>
						Design (disabled)
					</TabsTrigger>
				</TabsList>
				<TabsContent value="research">
					<Paragraph>Only the first tab can be selected.</Paragraph>
				</TabsContent>
				<TabsContent value="design">
					<Paragraph>Unreachable.</Paragraph>
				</TabsContent>
			</>
		),
	},
};
