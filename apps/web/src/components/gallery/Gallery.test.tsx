import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { image } from 'test/fixtures';
import { FullWidthImage } from './FullWidthImage';
import { GalleryItem } from './GalleryItem';

describe('GalleryItem', () => {
	it('links the image to its full-size URL, with alt text and caption from the image', () => {
		render(<GalleryItem image={image('Whiteboard', { caption: 'Workshop' })} />);
		const link = screen.getByRole('link');
		expect(link.getAttribute('href')).toContain('cdn.sanity.io');
		expect(screen.getByAltText('Whiteboard')).toBeInTheDocument();
		expect(screen.getByText('Workshop')).toBeInTheDocument();
	});

	it('renders nothing for an image without an asset', () => {
		const { container } = render(<GalleryItem image={{ alternativeText: 'x' }} />);
		expect(container).toBeEmptyDOMElement();
	});
});

describe('FullWidthImage', () => {
	it('renders the image with the module alt text', () => {
		render(<FullWidthImage input={{ image: image(), alternativeText: 'Hero' }} />);
		expect(screen.getByAltText('Hero')).toBeInTheDocument();
	});

	it('renders nothing without an image', () => {
		const { container } = render(<FullWidthImage input={{}} />);
		expect(container).toBeEmptyDOMElement();
	});
});
