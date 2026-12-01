import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { PortableText } from '@portabletext/react';
import { linkMarks } from './marks';

const block = (markDef: Record<string, unknown>) => [
	{
		_type: 'block',
		_key: 'b',
		style: 'normal',
		markDefs: [{ _key: 'm', ...markDef }],
		children: [{ _type: 'span', _key: 's', marks: ['m'], text: 'label' }],
	},
];

const render = (markDef: Record<string, unknown>) =>
	renderToStaticMarkup(<PortableText value={block(markDef)} components={{ marks: linkMarks }} />);

describe('RichText links', () => {
	it('renders a resolved internalLink as a same-tab link to the route', () => {
		const html = render({
			_type: 'internalLink',
			reference: { _type: 'reference', _ref: 'abc' },
			target: { _type: 'page', slug: 'portfolio' },
		});
		expect(html).toContain('href="/portfolio"');
		expect(html).not.toContain('target=');
		expect(html).not.toContain('[object Object]');
	});

	it('renders an unresolved internalLink as plain text, not a broken link', () => {
		const html = render({
			_type: 'internalLink',
			reference: { _type: 'reference', _ref: 'abc' },
			target: null,
		});
		expect(html).not.toContain('<a');
		expect(html).toContain('label');
	});

	it('renders customInternalLink as a same-tab link to the path', () => {
		const html = render({ _type: 'customInternalLink', path: '/resume' });
		expect(html).toContain('href="/resume"');
		expect(html).not.toContain('target=');
	});

	it('renders link as an external link in a new tab', () => {
		const html = render({ _type: 'link', href: 'https://example.com/' });
		expect(html).toContain('href="https://example.com/"');
		expect(html).toContain('target="_blank"');
		expect(html).toContain('rel="noopener noreferrer"');
	});
});
