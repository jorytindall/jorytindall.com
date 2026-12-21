import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Carousel } from './Carousel';

describe('Carousel', () => {
	it('renders a single child without controls', () => {
		render(
			<Carousel>
				<img src="/1.jpg" alt="One" />
			</Carousel>,
		);
		expect(screen.getByAltText('One')).toBeInTheDocument();
		expect(screen.queryByRole('button')).not.toBeInTheDocument();
	});

	it('labels the carousel and each slide, with prev, next and a dot per slide', () => {
		render(
			<Carousel label="Project images">
				<img src="/1.jpg" alt="One" />
				<img src="/2.jpg" alt="Two" />
				<img src="/3.jpg" alt="Three" />
			</Carousel>,
		);
		expect(screen.getByRole('region', { name: 'Project images' })).toBeInTheDocument();
		expect(screen.getByRole('group', { name: '2 of 3' })).toContainElement(
			screen.getByAltText('Two'),
		);
		expect(screen.getByRole('button', { name: 'Previous slide' })).toBeDisabled();
		expect(screen.getAllByRole('button', { name: /Go to slide/ })).toHaveLength(3);
		expect(screen.getByRole('button', { name: 'Go to slide 1' })).toHaveAttribute(
			'aria-current',
			'true',
		);
	});
});
