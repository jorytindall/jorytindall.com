import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { image } from 'test/fixtures';
import { BlogTitle } from './BlogTitle';

describe('BlogTitle', () => {
	it('renders image, category badges and the h1', () => {
		render(
			<BlogTitle
				title="On tokens"
				featuredImage={image('Cover')}
				categories={[{ name: 'Design' }, { name: 'Code' }]}
			/>,
		);
		expect(screen.getByRole('heading', { level: 1, name: 'On tokens' })).toBeInTheDocument();
		expect(screen.getByAltText('Cover')).toBeInTheDocument();
		expect(screen.getByText('Design')).toHaveClass('primary');
	});

	it('renders without an image or categories', () => {
		render(<BlogTitle title="Untitled" />);
		expect(screen.queryByRole('img')).not.toBeInTheDocument();
	});
});
