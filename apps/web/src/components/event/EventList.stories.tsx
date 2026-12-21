import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { EventList } from './EventList';

const meta = {
	title: 'Sections/Event list',
	component: EventList,
	args: {
		events: [
			{
				_id: 'single',
				title: 'Left Coast at the Royal Room',
				slug: 'left-coast-royal-room',
				eventFormat: 'single',
				date: '2027-02-12T03:30:00Z',
			},
			{
				_id: 'multi',
				title: 'Edmonds Jazz Walk',
				slug: 'edmonds-jazz-walk',
				eventFormat: 'multiDay',
				date: '2027-03-20T02:00:00Z',
				endDate: '2027-03-22T06:00:00Z',
			},
			{
				_id: 'series',
				title: 'Pit orchestra: In the Heights',
				slug: 'in-the-heights',
				eventFormat: 'series',
				date: '2027-04-02T02:30:00Z',
				performances: [
					{ _key: 'a', date: '2027-04-02T02:30:00Z' },
					{ _key: 'b', date: '2027-04-03T02:30:00Z' },
					{ _key: 'c', date: '2027-04-09T02:30:00Z' },
				],
			},
		],
	},
} satisfies Meta<typeof EventList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Empty: Story = {
	args: { events: [] },
};
