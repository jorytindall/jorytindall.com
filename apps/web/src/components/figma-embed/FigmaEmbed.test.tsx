import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FigmaEmbed } from './FigmaEmbed';

describe('FigmaEmbed', () => {
	it('embeds a Figma file with a titled iframe and caption', () => {
		render(
			<FigmaEmbed
				input={{
					title: 'Button spec',
					description: 'All states',
					figmaUrl: 'https://www.figma.com/design/abc123/Spec',
				}}
			/>,
		);
		const frame = screen.getByTitle('Button spec');
		expect(frame.tagName).toBe('IFRAME');
		expect(frame.getAttribute('src')).toContain('figma.com');
		expect(screen.getByText('All states')).toBeInTheDocument();
	});

	it('renders nothing for a URL that is not Figma', () => {
		const { container } = render(<FigmaEmbed input={{ figmaUrl: 'https://example.com' }} />);
		expect(container).toBeEmptyDOMElement();
	});
});
