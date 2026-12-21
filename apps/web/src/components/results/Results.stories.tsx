import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Results } from './Results';
import { ResultsItem } from './ResultsItem';

const meta = {
	title: 'Content blocks/Results',
	component: Results,
	args: {
		input: {
			description: 'Results',
			resultItems: [
				{
					_key: 'a',
					headline: 'Active users month-over-month',
					metric: '63%',
					percentageDirection: 'up',
				},
				{
					_key: 'b',
					headline: 'Monthly recurring revenue',
					metric: '22%',
					percentageDirection: 'up',
				},
				{
					_key: 'c',
					headline: 'Support tickets',
					metric: '40%',
					percentageDirection: 'down',
				},
				{
					_key: 'd',
					headline: 'Task success rate',
					metric: '85%',
					description: 'Based on prototype tests ran in UserTesting.',
				},
			],
		},
	},
} satisfies Meta<typeof Results>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Metrics: Story = {};

export const Qualitative: Story = {
	args: {
		input: {
			resultItems: [
				{
					_key: 'a',
					headline: 'International Partnerships',
					description:
						'Clear digital brand documentation enabled official license agreements with brands outside of the NBA.',
				},
				{
					_key: 'b',
					headline: 'Foundation for an Original Voice',
					description:
						'Empowered the team to develop original content for new product lines.',
				},
			],
		},
	},
};

export const Item: StoryObj<typeof ResultsItem> = {
	name: 'Results item',
	render: () => (
		<ResultsItem
			metric="63%"
			percentageDirection="up"
			headline="Active users month-over-month"
			description="Measured over the six months after launch."
		/>
	),
};
