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

	it("keeps each variant's existing look by default", () => {
		render(
			<>
				<Badge>Outlined</Badge>
				<Badge variant="inverse">Filled</Badge>
			</>,
		);
		expect(screen.getByText('Outlined')).toHaveClass('outlined');
		expect(screen.getByText('Filled')).toHaveClass('filled');
	});

	it.each(['outlined', 'filled'] as const)('applies appearance="%s"', (appearance) => {
		render(
			<Badge variant="tertiary" appearance={appearance}>
				Label
			</Badge>,
		);
		expect(screen.getByText('Label')).toHaveClass('tertiary', appearance);
	});
});
