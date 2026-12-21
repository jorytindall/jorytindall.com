import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Banner } from './Banner';

const content = [
	{
		_type: 'block',
		_key: 'b',
		style: 'normal',
		markDefs: [],
		children: [{ _type: 'span', _key: 's', marks: [], text: 'New case study is live' }],
	},
];

describe('Banner', () => {
	it('links an internal reference to its absolute route', () => {
		render(
			<Banner
				title="News"
				content={content}
				link={{ type: 'internal', internalLink: { _type: 'post', slug: 'hello' } }}
			/>,
		);
		const link = screen.getByRole('link');
		expect(link).toHaveAttribute('href', '/blog/hello');
		expect(link).toHaveTextContent('News');
		expect(link).toHaveTextContent('New case study is live');
	});

	it('links a custom path', () => {
		render(<Banner title="Résumé" link={{ type: 'customInternal', customLink: '/resume' }} />);
		expect(screen.getByRole('link')).toHaveAttribute('href', '/resume');
	});

	it('opens an external link in a new tab safely when asked', () => {
		render(
			<Banner
				title="Out"
				link={{ type: 'external', externalLink: 'https://example.com', target: '_blank' }}
			/>,
		);
		const link = screen.getByRole('link');
		expect(link).toHaveAttribute('target', '_blank');
		expect(link).toHaveAttribute('rel', 'noopener noreferrer');
	});

	it('still shows, without a link, when the link is missing or unresolvable', () => {
		const { rerender } = render(<Banner title="Heads up" link={null} />);
		expect(screen.queryByRole('link')).not.toBeInTheDocument();
		expect(screen.getByText('Heads up')).toBeInTheDocument();

		rerender(<Banner title="Heads up" link={{ type: 'internal', internalLink: null }} />);
		expect(screen.queryByRole('link')).not.toBeInTheDocument();
	});
});
