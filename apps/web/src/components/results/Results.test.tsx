import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Results } from './Results';
import { ResultsItem } from './ResultsItem';

describe('ResultsItem', () => {
	it('labels the direction arrow for screen readers', () => {
		const { rerender } = render(<ResultsItem metric="42%" direction="up" />);
		expect(screen.getByRole('img', { name: 'Increase' })).toBeInTheDocument();

		rerender(<ResultsItem metric="12%" direction="down" />);
		expect(screen.getByRole('img', { name: 'Decrease' })).toBeInTheDocument();
	});

	it('shows no arrow without a direction, and does not make the metric an h1', () => {
		render(<ResultsItem metric="3x" headline="Faster builds" />);
		expect(screen.queryByRole('img')).not.toBeInTheDocument();
		expect(screen.queryByRole('heading', { level: 1 })).not.toBeInTheDocument();
		expect(screen.getByText('3x')).toHaveClass('h1');
		expect(
			screen.getByRole('heading', { level: 6, name: 'Faster builds' }),
		).toBeInTheDocument();
	});
});

describe('Results', () => {
	it('maps percentageDirection from Sanity onto each item', () => {
		render(
			<Results
				input={{
					description: 'Outcomes',
					resultItems: [
						{ _key: 'a', metric: '40%', percentageDirection: 'up' },
						{ _key: 'b', metric: '10%', percentageDirection: 'down' },
					],
				}}
			/>,
		);
		expect(screen.getByRole('heading', { name: 'Outcomes' })).toBeInTheDocument();
		expect(screen.getAllByRole('img')).toHaveLength(2);
	});
});
