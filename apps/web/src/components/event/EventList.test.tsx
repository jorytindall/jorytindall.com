import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EventList } from './EventList';

describe('EventList', () => {
	it('links each event to its absolute route', () => {
		render(
			<EventList
				events={[
					{
						_id: '1',
						title: 'Jazz night',
						slug: 'jazz-night',
						date: '2027-01-15T20:00:00Z',
					},
				]}
			/>,
		);
		expect(screen.getByRole('link')).toHaveAttribute('href', '/events/jazz-night');
		expect(screen.getByText('Jazz night')).toBeInTheDocument();
	});

	it('shows the empty message', () => {
		render(<EventList events={[]} emptyMessage="Nothing booked" />);
		expect(screen.getByText('Nothing booked')).toHaveClass('noEvents');
	});
});
