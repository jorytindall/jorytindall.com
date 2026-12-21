import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { CenteredWrapper } from './CenteredWrapper';
import { Container } from './Container';
import { GridItem } from './GridItem';
import { GridWrapper } from './GridWrapper';
import { Main } from './Main';
import { RichTextWrapper } from './RichTextWrapper';

const box = () => screen.getByText('content');

describe('Container', () => {
	it('renders a div at default density', () => {
		render(<Container>content</Container>);
		expect(box().tagName).toBe('DIV');
		expect(box()).toHaveClass('density_default');
	});

	it.each(['section', 'article', 'aside'] as const)('renders <%s>', (el) => {
		render(<Container semanticElement={el}>content</Container>);
		expect(box().tagName).toBe(el.toUpperCase());
	});

	it.each(['default', 'spacious', 'packed', 'collapse'] as const)(
		'applies density="%s"',
		(density) => {
			render(<Container density={density}>content</Container>);
			expect(box()).toHaveClass(`density_${density}`);
		},
	);

	it('maps the flex props to their classes', () => {
		render(
			<Container
				isFlex
				flexDirection="column"
				justify="space-between"
				align="center"
				gap="extra-large"
				textAlign="center"
			>
				content
			</Container>,
		);
		expect(box()).toHaveClass(
			'isFlex',
			'isFlexColumn',
			'isFlexSpaceBetween',
			'isFlexAlignCenter',
			'isFlexGapExtraLarge',
			'textAlignCenter',
		);
	});

	it('adds no stray classes when the optional props are left out', () => {
		render(<Container>content</Container>);
		expect(box().className).toBe('density_default');
	});
});

describe('CenteredWrapper', () => {
	it('renders a div by default', () => {
		render(<CenteredWrapper>content</CenteredWrapper>);
		expect(box().tagName).toBe('DIV');
		expect(box().className).toBe('wrapper');
	});

	it('adds the collapse classes, and no "false" class when they are off', () => {
		const { rerender } = render(<CenteredWrapper collapseY={false}>content</CenteredWrapper>);
		expect(box().className).not.toMatch(/false/);

		rerender(
			<CenteredWrapper collapseX collapseY semanticElement="section">
				content
			</CenteredWrapper>,
		);
		expect(box().tagName).toBe('SECTION');
		expect(box()).toHaveClass('collapseX', 'collapseY');
	});
});

describe('GridItem', () => {
	it('starts in the content column by default', () => {
		render(<GridItem>content</GridItem>);
		expect(box().tagName).toBe('SECTION');
		expect(box()).toHaveClass('gridColumn2');
	});

	it('maps column 3, which the old type would not accept', () => {
		render(
			<GridItem gridColumn="3" gridSpan="2">
				content
			</GridItem>,
		);
		expect(box()).toHaveClass('gridColumn3', 'gridSpan2');
	});
});

describe('GridWrapper, Main and RichTextWrapper', () => {
	it('render their elements', () => {
		render(
			<Main>
				<GridWrapper>
					<RichTextWrapper collapse>content</RichTextWrapper>
				</GridWrapper>
			</Main>,
		);
		expect(screen.getByRole('main')).toBeInTheDocument();
		expect(box()).toHaveClass('wrapper', 'collapse');
		expect(box().parentElement).toHaveClass('gridWrapper');
	});
});
