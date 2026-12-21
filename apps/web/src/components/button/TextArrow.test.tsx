import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TextArrow } from './TextArrow';

describe('TextArrow', () => {
	it('renders a type="button" button without an href', () => {
		render(<TextArrow>More</TextArrow>);
		expect(screen.getByRole('button', { name: 'More' })).toHaveAttribute('type', 'button');
	});

	it('defaults to the primary variant', () => {
		render(<TextArrow>More</TextArrow>);
		expect(screen.getByRole('button')).toHaveClass('textArrow', 'variantPrimary');
	});

	it.each([
		['primary', 'variantPrimary'],
		['neutral', 'variantNeutral'],
		['inverse', 'variantInverse'],
	] as const)('maps variant="%s" to its class', (variant, className) => {
		render(<TextArrow variant={variant}>More</TextArrow>);
		expect(screen.getByRole('button')).toHaveClass(className);
	});

	it('renders a link with an href, and hides the arrow from assistive tech', () => {
		render(<TextArrow href="/events">All events</TextArrow>);
		const link = screen.getByRole('link', { name: 'All events' });
		expect(link).toHaveAttribute('href', '/events');
		expect(link.querySelector('svg')).toHaveAttribute('aria-hidden', 'true');
	});

	it('does not hard-code the arrow colour, so variants can recolour it', () => {
		render(<TextArrow href="/">Home</TextArrow>);
		const path = screen.getByRole('link').querySelector('path');
		expect(path).not.toHaveAttribute('fill');
	});

	it('adds rel="noopener noreferrer" to target="_blank"', () => {
		render(
			<TextArrow href="https://strava.com" target="_blank">
				Strava
			</TextArrow>,
		);
		expect(screen.getByRole('link')).toHaveAttribute('rel', 'noopener noreferrer');
	});
});
