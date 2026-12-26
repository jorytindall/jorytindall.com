import { describe, expect, it } from 'vitest';
import { buildTemplate } from './buildTemplate.ts';
import type { CodeProp, ComponentSpec, FigmaProperty } from './types.ts';

const spec: ComponentSpec = {
	name: 'Card',
	source: 'src/components/card/Card.tsx',
	importFrom: 'components/card',
	nodeId: '1:1',
};
const code = (name: string, extra: Partial<CodeProp> = {}): CodeProp => ({
	name,
	isNode: false,
	isBoolean: false,
	...extra,
});
const node = { isNode: true };
const build = (
	codeProps: CodeProp[],
	figma: Record<string, FigmaProperty>,
	extra: Partial<ComponentSpec> = {},
) => buildTemplate({ ...spec, ...extra }, codeProps, figma).template;

describe('buildTemplate', () => {
	it('renders a children slot between the tags', () => {
		const out = build([code('children', node)], { children: { type: 'SLOT' } });
		expect(out).toContain("const children = instance.getSlot('children');");
		expect(out).toContain("<Card>${children ?? ''}</Card>");
	});

	it('passes any other slot as a prop, and leaves it out when empty', () => {
		const out = build([code('media', node)], { media: { type: 'SLOT' } });
		expect(out).toContain("${media?.length ? figma.code` media={${media}}` : ''}");
	});

	it('rejects a slot for a prop that is not a ReactNode', () => {
		expect(() => build([code('title')], { title: { type: 'SLOT' } })).toThrow(
			/not a ReactNode/,
		);
	});

	it('adds the attribute a Figma-only state stands for', () => {
		const state: FigmaProperty = { type: 'VARIANT', variantOptions: ['default', 'hover'] };
		const out = build(
			[],
			{ state },
			{ figmaOnlyProps: { state: { default: '', hover: 'link="#"' } } },
		);
		expect(out).toContain(`hover: ' link="#"'`);
		expect(out).toContain("default: ''");
		expect(out).toContain("<Card${state ?? ''} />");
	});

	it('rejects Figma-only states that are out of date, or that code has a prop for', () => {
		const state: FigmaProperty = { type: 'VARIANT', variantOptions: ['default', 'focus'] };
		const figmaOnlyProps = { state: { default: '', hover: '' } };
		expect(() => build([], { state }, { figmaOnlyProps })).toThrow(
			/but Figma has default, focus/,
		);
		expect(() => build([code('state')], { state }, { figmaOnlyProps })).toThrow(
			/has this prop/,
		);
	});

	it('leaves out an optional text prop while its "show" boolean is off', () => {
		const out = build([code('title')], {
			title: { type: 'TEXT' },
			'show title': { type: 'BOOLEAN' },
		});
		expect(out).toContain(
			`instance.getBoolean('show title') ? figma.code\` title="\${title}"\``,
		);
	});

	it('leaves out a text prop that still has the code default', () => {
		const out = build([code('heading', { defaultValue: 'Projects' })], {
			heading: { type: 'TEXT' },
		});
		expect(out).toContain("heading !== 'Projects' ? figma.code` heading=");
	});

	it('reads a wrapper’s props from the nested instance', () => {
		const out = build([], {}, { wraps: { name: 'Button', layer: 'Button' } });
		expect(out).toContain("figma.selectedInstance.findInstance('Button')");
	});

	it('writes {false} for a boolean that code defaults to true', () => {
		const isOpen: FigmaProperty = { type: 'VARIANT', variantOptions: ['true', 'false'] };
		const out = build([code('isOpen', { isBoolean: true, defaultValue: 'true' })], { isOpen });
		expect(out).toContain("${!isOpen ? ' isOpen={false}' : ''}");
	});

	it('writes an object prop while its Figma boolean is on', () => {
		const objectProps = { image: '{ src }' };
		const out = build([code('image')], { image: { type: 'BOOLEAN' } }, { objectProps });
		expect(out).toContain("${image ? ' image={{ src }}' : ''}");
		expect(() => build([code('image')], {}, { objectProps })).toThrow(/no "image" boolean/);
	});

	it('writes static expressions, and skips the instance when there is nothing to read', () => {
		const out = build([code('input')], {}, { staticProps: { input: { expression: 'data' } } });
		expect(out).toContain('<Card input={data} />');
		expect(out).not.toContain('selectedInstance');
	});
});
