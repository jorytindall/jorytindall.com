import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Impact } from './Impact';

describe('Impact', () => {
	it('renders values and descriptions as a description list', () => {
		render(
			<Impact
				input={{
					title: 'Impact',
					impacts: [
						{ _key: 'a', value: '30+', description: 'Teams adopted it' },
						{ _key: 'b' },
					],
				}}
			/>,
		);
		expect(screen.getByRole('heading', { name: 'Impact' })).toBeInTheDocument();
		expect(screen.getByRole('term')).toHaveTextContent('30+');
		expect(screen.getByRole('definition')).toHaveTextContent('Teams adopted it');
	});

	it('renders nothing when empty', () => {
		const { container } = render(<Impact input={{ impacts: [{ _key: 'a' }] }} />);
		expect(container).toBeEmptyDOMElement();
	});
});
