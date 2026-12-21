import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Badge } from './index';

describe('Badge', () => {
	it('renders its children', () => {
		render(<Badge>Design systems</Badge>);
		expect(screen.getByText('Design systems')).toBeInTheDocument();
	});

	it('defaults to the primary variant', () => {
		render(<Badge>Label</Badge>);
		expect(screen.getByText('Label')).toHaveClass('primary');
	});

	it.each(['primary', 'secondary', 'tertiary', 'inverse'] as const)(
		'applies the %s variant class',
		(variant) => {
			render(<Badge variant={variant}>Label</Badge>);
			expect(screen.getByText('Label')).toHaveClass(variant);
		},
	);
});
