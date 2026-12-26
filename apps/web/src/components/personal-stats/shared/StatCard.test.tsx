import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { StatCard } from './StatCard';

describe('StatCard', () => {
	it('defaults to a vertical primary card with medium spacing', () => {
		render(<StatCard>content</StatCard>);
		expect(screen.getByText('content')).toHaveClass(
			'statCard',
			'vertical',
			'primary',
			'paddingMd',
			'gapMd',
		);
	});

	it('maps orientation, variant, padding and gap', () => {
		render(
			<StatCard orientation="horizontal" variant="secondary" padding="small" gap="none">
				content
			</StatCard>,
		);
		expect(screen.getByText('content')).toHaveClass(
			'horizontal',
			'secondary',
			'paddingSm',
			'gapNone',
		);
	});

	it('removes the padding when padding is "none"', () => {
		render(<StatCard padding="none">content</StatCard>);
		expect(screen.getByText('content')).toHaveClass('paddingNone');
	});
});
