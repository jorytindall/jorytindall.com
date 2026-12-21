import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Headline } from './Headline';
import { Code, Paragraph } from './Body';
import { InlineLink } from './InlineLink';
import { Item, List } from './List';

describe('Headline', () => {
	it.each(['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const)(
		'renders <%s> sized to match by default',
		(tag) => {
			render(<Headline tag={tag}>Title</Headline>);
			const heading = screen.getByRole('heading', { level: Number(tag[1]) });
			expect(heading).toHaveClass(tag);
		},
	);

	it('defaults to an h1', () => {
		render(<Headline>Title</Headline>);
		expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
	});

	it('lets size differ from the tag', () => {
		render(
			<Headline tag="h2" size="mega">
				Title
			</Headline>,
		);
		const heading = screen.getByRole('heading', { level: 2 });
		expect(heading).toHaveClass('mega');
		expect(heading).not.toHaveClass('h2');
	});

	it('gives a <p> headline a real size class instead of an undefined one', () => {
		render(<Headline tag="p">Title</Headline>);
		const el = screen.getByText('Title');
		expect(el.tagName).toBe('P');
		expect(el).toHaveClass('h1');
		expect(el.className).not.toMatch(/undefined|false/);
	});

	it.each([
		['primary', 'colorPrimary'],
		['secondary', 'colorSecondary'],
		['light', 'colorLight'],
	] as const)('maps color="%s" to %s', (color, className) => {
		render(<Headline color={color}>Title</Headline>);
		expect(screen.getByRole('heading')).toHaveClass(className);
	});

	it('adds collapse and className', () => {
		render(
			<Headline collapse className="extra">
				Title
			</Headline>,
		);
		expect(screen.getByRole('heading')).toHaveClass('collapse', 'extra');
	});
});

describe('Paragraph', () => {
	it('defaults to the primary variant with the secondary colour', () => {
		render(<Paragraph>Body</Paragraph>);
		expect(screen.getByText('Body')).toHaveClass('primary', 'colorSecondary');
	});

	it.each(['lead', 'primary', 'secondary'] as const)('applies the %s variant', (variant) => {
		render(<Paragraph variant={variant}>Body</Paragraph>);
		expect(screen.getByText('Body')).toHaveClass(variant);
	});

	it('keeps variant and colour classes apart, so one cannot override the other', () => {
		render(
			<Paragraph variant="primary" color="primary">
				Body
			</Paragraph>,
		);
		const p = screen.getByText('Body');
		expect(p).toHaveClass('primary', 'colorPrimary');
		expect(p).not.toHaveClass('secondary');
	});

	it('adds collapse', () => {
		render(<Paragraph collapse>Body</Paragraph>);
		expect(screen.getByText('Body')).toHaveClass('collapse');
	});
});

describe('Code', () => {
	it('renders inline code', () => {
		render(<Code>pnpm verify</Code>);
		expect(screen.getByText('pnpm verify').tagName).toBe('CODE');
	});
});

describe('InlineLink', () => {
	it('opens other origins in a new tab with rel="noopener noreferrer" by default', () => {
		render(<InlineLink href="https://example.com">Example</InlineLink>);
		const link = screen.getByRole('link', { name: 'Example' });
		expect(link).toHaveAttribute('target', '_blank');
		expect(link).toHaveAttribute('rel', 'noopener noreferrer');
	});

	it('honours target="_self" without adding rel', () => {
		render(
			<InlineLink href="/resume/x.pdf" target="_self">
				PDF
			</InlineLink>,
		);
		const link = screen.getByRole('link');
		expect(link).toHaveAttribute('target', '_self');
		expect(link).not.toHaveAttribute('rel');
	});

	it('renders an internal link in the same tab', () => {
		render(
			<InlineLink isInternal href="/portfolio">
				Portfolio
			</InlineLink>,
		);
		const link = screen.getByRole('link');
		expect(link).toHaveAttribute('href', '/portfolio');
		expect(link).not.toHaveAttribute('target');
	});

	it.each([
		['primary', 'linkPrimary'],
		['secondary', 'linkSecondary'],
		['tertiary', 'linkTertiary'],
	] as const)('maps variant="%s" to %s', (variant, className) => {
		render(
			<InlineLink href="/" variant={variant}>
				Link
			</InlineLink>,
		);
		expect(screen.getByRole('link')).toHaveClass('link', className);
	});
});

describe('List', () => {
	it('renders a bulleted list by default', () => {
		render(
			<List>
				<Item>One</Item>
			</List>,
		);
		expect(screen.getByRole('list').tagName).toBe('UL');
		expect(screen.getByRole('listitem')).toHaveTextContent('One');
	});

	it('renders a numbered list with type="ol"', () => {
		render(
			<List type="ol">
				<Item>One</Item>
			</List>,
		);
		expect(screen.getByRole('list').tagName).toBe('OL');
	});
});
