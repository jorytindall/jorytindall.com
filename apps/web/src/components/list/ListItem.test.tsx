import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ListItem } from './index';

describe('ListItem', () => {
	it('is a link when given one', () => {
		render(
			<ListItem title="A talk" link="/speaking/a-talk">
				Details
			</ListItem>,
		);
		const link = screen.getByRole('link');
		expect(link).toHaveAttribute('href', '/speaking/a-talk');
		expect(link).toHaveClass('wrapper', 'link');
	});

	it('is an article otherwise', () => {
		render(<ListItem title="A talk" />);
		expect(screen.queryByRole('link')).not.toBeInTheDocument();
		expect(screen.getByRole('article')).toHaveTextContent('A talk');
	});
});
