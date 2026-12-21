import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PageTitle } from './PageTitle';

describe('PageTitle', () => {
	it('renders the mega title as the page h1, and the label arrow as decoration', () => {
		const { container } = render(<PageTitle title="Portfolio" megaTitle="Selected work" />);
		expect(
			screen.getByRole('heading', { level: 1, name: 'Selected work' }),
		).toBeInTheDocument();
		const svg = container.querySelector('svg');
		expect(svg).toHaveAttribute('aria-hidden', 'true');
		expect(svg?.querySelector('path')).not.toHaveAttribute('fill');
	});

	it('leaves out what it is not given', () => {
		render(<PageTitle title="Blog" />);
		expect(screen.queryByRole('heading')).not.toBeInTheDocument();
	});
});
