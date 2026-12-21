import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ModuleRenderer, type Module } from './index';

const block = (text: string) => [
	{
		_type: 'block',
		_key: text,
		style: 'normal',
		markDefs: [],
		children: [{ _type: 'span', _key: 's', marks: [], text }],
	},
];

describe('ModuleRenderer', () => {
	it('renders modules in order inside the page grid', () => {
		render(
			<ModuleRenderer
				modules={[
					{ _type: 'richText', _key: '1', content: block('Intro') },
					{
						_type: 'impactBlock',
						_key: '2',
						title: 'Impact',
						impacts: [{ _key: 'a', value: '30+' }],
					},
				]}
			/>,
		);
		expect(screen.getByText('Intro')).toBeInTheDocument();
		expect(screen.getByRole('heading', { name: 'Impact' })).toBeInTheDocument();
	});

	it('renders a tabs module, and skips one with no tabs or no content', () => {
		render(
			<ModuleRenderer
				modules={[
					{
						_type: 'tabs',
						_key: 't',
						tabs: [
							{ _key: 'a', label: 'One', content: [{ content: block('First tab') }] },
							{ _key: 'b', label: 'Two' },
						],
					},
					{ _type: 'tabs', _key: 'empty', tabs: [] },
				]}
			/>,
		);
		expect(screen.getAllByRole('tab')).toHaveLength(2);
		expect(screen.getByRole('tabpanel')).toHaveTextContent('First tab');
	});

	it('renders nothing for missing modules', () => {
		const { container } = render(<ModuleRenderer modules={null} />);
		expect(container.querySelector('section')).toBeEmptyDOMElement();
	});

	it('fails loudly outside production for an unhandled module type', () => {
		const unknown = [{ _type: 'brandNewModule', _key: 'x' }] as unknown as Module[];
		expect(() => render(<ModuleRenderer modules={unknown} />)).toThrow(/brandNewModule/);
	});
});
