import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Callout } from './Callout';

describe('Callout', () => {
	it('renders headline, subtitle and body', () => {
		render(
			<Callout headline="Heads up" subtitle="Supporting line">
				<p>Body</p>
			</Callout>,
		);
		expect(screen.getByRole('heading', { level: 4, name: 'Heads up' })).toBeInTheDocument();
		expect(screen.getByText('Supporting line')).toBeInTheDocument();
		expect(screen.getByText('Body')).toBeInTheDocument();
	});

	it('leaves out what it is not given', () => {
		render(<Callout>Body only</Callout>);
		expect(screen.queryByRole('heading')).not.toBeInTheDocument();
	});
});
