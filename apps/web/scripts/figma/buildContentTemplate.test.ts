import ts from 'typescript';
import { describe, expect, it } from 'vitest';
import { buildTemplate } from './buildTemplate.ts';
import type { CodeProp, ComponentSpec, FigmaProperty } from './types.ts';

const code = (name: string, extra: Partial<CodeProp> = {}): CodeProp => ({
	name,
	isNode: false,
	isBoolean: false,
	...extra,
});
const show: FigmaProperty = { type: 'BOOLEAN' };

interface Fake {
	values?: Record<string, string | boolean>;
	/** Nested Headline and Paragraph instances, by layer name. */
	text?: Record<string, string>;
	slots?: Record<string, unknown[]>;
}

/** Runs a generated template the way Figma does, against a stand-in instance. */
function run(template: string, fake: Fake) {
	const instance = {
		getBoolean: (n: string) => fake.values?.[n],
		getString: (n: string) => fake.values?.[n],
		getEnum: (n: string, map: Record<string, unknown>) => map[String(fake.values?.[n])],
		getSlot: (n: string) => ({ connectedInstances: fake.slots?.[n] ?? [] }),
		findInstance: (n: string) =>
			fake.text?.[n] === undefined
				? { type: 'ERROR' }
				: {
						type: 'INSTANCE',
						findText: () => ({ type: 'TEXT', textContent: fake.text?.[n] }),
					},
	};
	const figma = { selectedInstance: instance, code: String.raw };
	const js = ts.transpileModule(template, {
		compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
	}).outputText;
	const exports: { default?: { example: string; metadata: { props?: unknown } } } = {};
	new Function('exports', 'require', js)(exports, () => figma);
	return exports.default!;
}

const item: ComponentSpec = {
	name: 'CardItem',
	source: 'src/CardItem.tsx',
	importFrom: 'components/card',
	nodeId: '1:1',
	content: { text: ['title'], values: { image: 'image' }, item: true },
};
const itemFigma: Record<string, FigmaProperty> = { 'show title': show, image: show };
const itemProps = [code('title'), code('image')];
const itemTemplate = buildTemplate(item, itemProps, itemFigma).template;

const list: ComponentSpec = {
	name: 'Cards',
	source: 'src/Cards.tsx',
	importFrom: 'components/card',
	nodeId: '1:2',
	content: {
		prop: 'input',
		items: { cards: { component: 'CardItem', rename: { title: 'heading' } } },
	},
};
const listProps = (...fields: string[]) => [
	code('input', {
		fields: () => [code('cards', { fields: () => ['_key', ...fields].map((f) => code(f)) })],
	}),
];
const find = () => ({ spec: item, figma: itemFigma });

describe('buildContentTemplate', () => {
	it('reads text from nested instances and leaves out what is hidden', () => {
		const text = { title: 'Token pipeline' };
		expect(
			run(itemTemplate, { text, values: { 'show title': true, image: true } }).example,
		).toBe('<CardItem title="Token pipeline" image={image} />');
		expect(
			run(itemTemplate, { text, values: { 'show title': false, image: false } }).example,
		).toBe('<CardItem />');
	});

	it('writes text that an attribute cannot quote as an expression', () => {
		const values = { 'show title': true };
		expect(run(itemTemplate, { text: { title: 'A "b"' }, values }).example).toBe(
			'<CardItem title={"A \\"b\\""} />',
		);
		expect(run(itemTemplate, { text: { title: 'a\n`${b}`' }, values }).example).toBe(
			'<CardItem title={`a\n\\`\\${b}\\``} />',
		);
	});

	it('fills an array from the instances in a slot, with the array’s field names', () => {
		const { template } = buildTemplate(
			list,
			listProps('heading', 'image'),
			{ cards: { type: 'SLOT' } },
			find,
		);
		const card = (title: string) => ({
			executeTemplate: () =>
				run(itemTemplate, { text: { title }, values: { 'show title': true } }),
		});
		expect(run(template, { slots: { cards: [card('One'), card('Two')] } }).example).toBe(
			`<Cards input={{ cards: [{ _key: '1', heading: "One" }, { _key: '2', heading: "Two" }] }} />`,
		);
	});

	it('fails when an item has a field the array does not', () => {
		expect(() =>
			buildTemplate(list, listProps('image'), { cards: { type: 'SLOT' } }, find),
		).toThrow(/code has no "heading" field/);
	});

	it('fails when Figma has a property code does not', () => {
		expect(() =>
			buildTemplate(item, itemProps, { ...itemFigma, elevation: { type: 'TEXT' } }),
		).toThrow(/"elevation" has no matching prop/);
	});
});
