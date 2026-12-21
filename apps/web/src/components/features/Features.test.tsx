import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { image } from 'test/fixtures';
import { Features } from './Features';

describe('Features', () => {
	it('renders each item with its image, title and description', () => {
		render(
			<Features
				input={{
					featureItems: [
						{
							_key: 'a',
							title: 'Tokens',
							description: 'One source',
							image: image('Token map'),
						},
						{ _key: 'b', title: 'Docs' },
					],
				}}
			/>,
		);
		expect(screen.getAllByRole('heading', { level: 5 })).toHaveLength(2);
		expect(screen.getByText('One source')).toBeInTheDocument();
		expect(screen.getByAltText('Token map')).toBeInTheDocument();
		expect(screen.getAllByRole('img')).toHaveLength(1);
	});

	it('renders nothing without items', () => {
		const { container } = render(<Features input={{}} />);
		expect(container).toBeEmptyDOMElement();
	});
});
