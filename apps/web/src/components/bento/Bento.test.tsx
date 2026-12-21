import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BentoBox } from './BentoBox';
import { BentoItem } from './BentoItem';

describe('BentoBox', () => {
	it('is full bleed by default', () => {
		render(<BentoBox>content</BentoBox>);
		expect(screen.getByText('content')).toHaveClass('wrapper', 'isFullBleed');
	});

	it('can sit at content width, without a stray "false" class', () => {
		render(<BentoBox isFullBleed={false}>content</BentoBox>);
		expect(screen.getByText('content').className).toBe('wrapper');
	});
});

describe('BentoItem', () => {
	it('is an article with medium size and padding by default', () => {
		render(<BentoItem>content</BentoItem>);
		const article = screen.getByRole('article');
		expect(article).toHaveClass('outer', 'sizeMedium');
		expect(screen.getByText('content')).toHaveClass('inner', 'paddingMedium');
	});

	it('becomes an interactive link when given an href', () => {
		render(<BentoItem href="/portfolio/helios">content</BentoItem>);
		const link = screen.getByRole('link');
		expect(link).toHaveAttribute('href', '/portfolio/helios');
		expect(link).toHaveClass('isInteractive');
	});

	it.each([
		['primary', 'primary'],
		['dark', 'dark'],
		['light', 'white'],
	] as const)('maps background="%s" to .%s', (background, className) => {
		render(<BentoItem background={background}>content</BentoItem>);
		expect(screen.getByRole('article')).toHaveClass(className);
	});

	it('maps size, padding, gap and isJustified', () => {
		render(
			<BentoItem size="x-large" padding="none" gap="large" isJustified>
				content
			</BentoItem>,
		);
		expect(screen.getByRole('article')).toHaveClass('sizeXLarge');
		expect(screen.getByText('content')).toHaveClass('paddingNone', 'gapLarge', 'isJustified');
	});

	it('places a single image above or below the content', () => {
		const { rerender } = render(
			<BentoItem image={{ src: '/a.jpg', alt: 'Cover' }}>content</BentoItem>,
		);
		const article = screen.getByRole('article');
		expect(article.firstElementChild).toContainElement(screen.getByAltText('Cover'));

		rerender(
			<BentoItem image={{ src: '/a.jpg', alt: 'Cover' }} imagePosition="bottom">
				content
			</BentoItem>,
		);
		expect(screen.getByRole('article').lastElementChild).toContainElement(
			screen.getByAltText('Cover'),
		);
	});

	it('prefers the images carousel over a single image', () => {
		render(
			<BentoItem
				image={{ src: '/a.jpg', alt: 'Single' }}
				images={[
					{ src: '/1.jpg', alt: 'One' },
					{ src: '/2.jpg', alt: 'Two' },
				]}
			>
				content
			</BentoItem>,
		);
		expect(screen.queryByAltText('Single')).not.toBeInTheDocument();
		expect(screen.getByRole('region', { name: 'Images' })).toBeInTheDocument();
		expect(screen.getByAltText('Two')).toBeInTheDocument();
	});
});
