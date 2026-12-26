import type { CodeProp, ComponentSpec, ContentSpec, FigmaProperty } from './types.ts';

const q = (s: string) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
const variable = (s: string) => s.replace(/\W/g, '_');

export interface ContentTemplate {
	/** Statements that read the Figma instance. */
	lines: string[];
	/** The snippet, as the inside of a `figma.code` template literal. */
	jsx: string;
	/** Expression for this component's object-literal fields, when a list can hold it. */
	itemFields?: string;
	mapped: Set<string>;
	errors: string[];
}

/** One prop or field: `source` is a template expression giving its code, or a falsy value. */
interface Entry {
	name: string;
	source: string;
	/** A plain string, which an attribute can write in quotes instead of braces. */
	isText?: boolean;
	/** Reads as a bare attribute (`wrapLines`) when its source is `true`. */
	isBoolean?: boolean;
	/** A quoted string from the spec, written as is. */
	literal?: string;
	/** The Figma value is absent unless this holds. */
	when?: string;
}

/** The names a component adds to an object literal when it is an item in a list. */
export function itemFieldNames(content: ContentSpec, figma: Record<string, FigmaProperty>) {
	if (content.item === true || !content.item) {
		return [
			...new Set([
				...(content.text ?? []),
				...Object.keys(content.values ?? {}),
				...Object.keys(figma).filter((n) => !n.startsWith('show ')),
			]),
		];
	}
	return content.objects?.[content.item]?.fields ?? [];
}

/**
 * Builds the snippet for a component whose content is objects and lists: a Sanity module's
 * `input`, an array filled by the instances in a slot, or text held in nested Headline and
 * Paragraph instances. `buildTemplate` hands over every spec that has `content`.
 */
export function buildContentTemplate(
	spec: ComponentSpec & { content: ContentSpec },
	codeProps: CodeProp[],
	figma: Record<string, FigmaProperty>,
	findComponent: (
		name: string,
	) => { spec: ComponentSpec; figma: Record<string, FigmaProperty> } | undefined,
): ContentTemplate {
	const { content } = spec;
	const errors: string[] = [];
	const lines: string[] = [];
	const used = new Set<string>();
	const fail = (message: string) => errors.push(`${spec.name}: ${message}`);

	let props = codeProps;
	if (content.prop) {
		const fields = codeProps.find((p) => p.name === content.prop)?.fields?.();
		if (!fields) fail(`content.prop "${content.prop}" is not an object prop in code`);
		props = fields ?? [];
	}
	const byName = new Map(props.map((p) => [p.name, p]));

	const readText = (name: string, isLayer: boolean) => {
		const v = variable(name);
		let read: string;
		if (isLayer) {
			lines.push(
				`const ${v}Layer = instance.findInstance(${q(name)});`,
				`const ${v}Text = ${v}Layer.type === 'INSTANCE' ? ${v}Layer.findText('children') : undefined;`,
			);
			read = `${v}Text?.type === 'TEXT' ? ${v}Text.textContent : undefined`;
		} else {
			used.add(name);
			read = `instance.getString(${q(name)})`;
		}
		const show = `show ${name}`;
		if (figma[show]) {
			used.add(show);
			if (figma[show].type !== 'BOOLEAN') fail(`Figma "${show}" must be a boolean`);
			read = `instance.getBoolean(${q(show)}) ? ${isLayer ? `(${read})` : read} : undefined`;
		}
		if (content.stripQuotes?.includes(name)) {
			read = `${read.includes('?') ? `(${read})` : read}?.replace(/^["“]|["”]$/g, '')`;
		}
		lines.push(`const ${v} = ${read};`);
	};
	const textEntry = (name: string): Entry => ({
		name,
		source: `str(${variable(name)})`,
		isText: true,
		when: variable(name),
	});
	const isTextProp = (name: string) =>
		content.text?.includes(name) || figma[name]?.type === 'TEXT';

	/** Everything `name` could mean, checked in the order the spec overrides Figma. */
	const build = (name: string, code: CodeProp): Entry | undefined => {
		const v = variable(name);
		const prop = figma[name];
		const object = content.objects?.[name];
		if (object) {
			const fields = code.fields?.();
			const parts: string[] = [];
			for (const f of object.fields) {
				if (fields && !fields.some((x) => x.name === f))
					fail(`objects.${name}: code has no "${f}" field`);
				if (!isTextProp(f)) {
					fail(`objects.${name}: Figma has no "${f}" text`);
					continue;
				}
				readText(f, Boolean(content.text?.includes(f)));
				parts.push(`${variable(f)} && \`${f}: \${str(${variable(f)})}\``);
			}
			const before = object.before ? [q(object.before)] : [];
			const after = object.after ? [q(object.after)] : [];
			lines.push(
				`const ${v}Fields = [${[...before, ...parts, ...after].join(', ')}].filter(Boolean).join(', ');`,
			);
			if (!object.list) return { name, source: `\`{ \${${v}Fields} }\`` };
			let rest = "''";
			if (object.rest) {
				used.add(name);
				const options = prop?.variantOptions ?? [];
				const listed = Object.keys(object.rest);
				if ([...options].sort().join() !== [...listed].sort().join())
					fail(
						`objects.${name}.rest lists ${listed} but Figma has ${options.join() || 'none'}`,
					);
				const map = Object.entries(object.rest).map(
					([k, x]) => `${k}: ${q(x && `, ${x}`)}`,
				);
				rest = `instance.getEnum(${q(name)}, { ${map.join(', ')} }) ?? ''`;
			}
			lines.push(`const ${v}Rest = ${rest};`);
			return { name, source: `\`[{ \${${v}Fields} }\${${v}Rest}]\`` };
		}
		const item = content.items?.[name];
		if (item) {
			used.add(name);
			if (prop?.type !== 'SLOT') fail(`items.${name}: Figma has no "${name}" slot`);
			const inner = findComponent(item.component);
			if (!inner?.spec.content?.item) {
				fail(`items.${name}: ${item.component} is not mapped with content.item`);
			} else {
				const fields = code.fields?.();
				for (const f of itemFieldNames(inner.spec.content, inner.figma)) {
					const renamed = item.rename?.[f] ?? f;
					if (fields && !fields.some((x) => x.name === renamed))
						fail(`items.${name}: code has no "${renamed}" field`);
				}
			}
			const field = '`${name}: ${value}`';
			const renamed = Object.entries(item.rename ?? {}).reduceRight(
				(acc, [from, to]) => `name === ${q(from)} ? \`${to}: \${value}\` : ${acc}`,
				field,
			);
			lines.push(
				`const ${v} = (instance.getSlot(${q(name)})?.connectedInstances ?? [])`,
				`\t.map((item) => item.executeTemplate().metadata?.props?.fields as Record<string, string> | undefined)`,
				`\t.filter((fields) => fields !== undefined)`,
				`\t.map((fields, i) => [\`_key: '\${i + 1}'\`, ...Object.entries(fields).map(([name, value]) => name.startsWith('...') ? name : ${renamed})].join(', '));`,
			);
			return {
				name,
				source: `\`[\${${v}.map((fields) => \`{ \${fields} }\`).join(', ')}]\``,
				when: `${v}.length > 0`,
			};
		}
		const value = content.values?.[name];
		if (value !== undefined) {
			const toggle = [name, `show ${name}`].find((n) => figma[n]?.type === 'BOOLEAN');
			if (toggle) used.add(toggle);
			return {
				name,
				source: q(value),
				literal: /^"[^"\\]*"$/.test(value) ? value : undefined,
				when: toggle && `instance.getBoolean(${q(toggle)})`,
			};
		}
		if (isTextProp(name)) {
			readText(name, Boolean(content.text?.includes(name)));
			return textEntry(name);
		}
		if (!prop) return undefined;
		used.add(name);
		if (prop.type === 'VARIANT') {
			const options = prop.variantOptions ?? [];
			const figmaOnly = spec.figmaOnlyOptions?.[name] ?? [];
			for (const o of options)
				if (!code.values?.includes(o) && !figmaOnly.includes(o))
					fail(`Figma ${name}="${o}" has no code value`);
			for (const c of code.values ?? [])
				if (!options.includes(c)) fail(`code ${name}="${c}" has no Figma variant`);
			const map = options.map(
				(o) => `${q(o)}: ${figmaOnly.includes(o) ? 'undefined' : q(o)}`,
			);
			lines.push(`const ${v} = instance.getEnum(${q(name)}, { ${map.join(', ')} });`);
			const notDefault = code.defaultValue && `${v} !== ${q(code.defaultValue)}`;
			return {
				name,
				source: `str(${v})`,
				isText: true,
				when: [v, notDefault].filter(Boolean).join(' && '),
			};
		}
		if (prop.type === 'BOOLEAN' && code.isBoolean) {
			lines.push(`const ${v} = instance.getBoolean(${q(name)});`);
			const isOnByDefault = code.defaultValue === 'true';
			return {
				name,
				source: `String(${v})`,
				isBoolean: !isOnByDefault,
				when: isOnByDefault ? `!${v}` : v,
			};
		}
		fail(`can't map Figma ${prop.type} "${name}"`);
		return undefined;
	};

	const entries: Entry[] = [];
	const mapped = new Set<string>(content.prop ? [content.prop] : []);
	let children = '';
	for (const code of props) {
		if (code.name === 'children' && figma.children) {
			mapped.add('children');
			if (figma.children.type === 'SLOT') {
				used.add('children');
				lines.push(`const children = instance.getSlot('children');`);
			} else {
				readText('children', false);
			}
			children = "${children ?? ''}";
			continue;
		}
		const entry = build(code.name, code);
		if (!entry) continue;
		entries.push(entry);
		if (!content.prop) mapped.add(code.name);
	}

	for (const name of Object.keys(figma)) {
		if (used.has(name)) continue;
		fail(`Figma property "${name}" has no matching prop`);
	}
	const known = [
		...(content.text ?? []),
		...Object.keys(content.values ?? {}),
		...Object.keys(content.items ?? {}),
		...Object.keys(content.objects ?? {}),
	];
	const inObjects = Object.values(content.objects ?? {}).flatMap((o) => o.fields);
	for (const name of new Set(known)) {
		if (!byName.has(name) && !inObjects.includes(name)) fail(`code has no "${name}" prop`);
	}

	const asField = (e: Entry) => {
		const field = `\`${e.name}: \${${e.source}}\``;
		return e.when ? `${e.when} && ${field}` : field;
	};
	const asAttribute = (e: Entry) => {
		let attribute = `\` ${e.name}={\${${e.source}}}\``;
		if (e.isText) attribute = `\` ${e.name}=\${attr(${variable(e.name)})}\``;
		if (e.literal) attribute = q(` ${e.name}=${e.literal}`);
		if (e.isBoolean) attribute = q(` ${e.name}`);
		return e.when ? `${e.when} && ${attribute}` : attribute;
	};

	let attributes = '';
	if (content.prop) {
		lines.push(
			`const fields = [${entries.map(asField).join(', ')}].filter(Boolean).join(', ');`,
		);
		attributes = ` ${content.prop}={{ \${fields} }}`;
	} else if (entries.length) {
		lines.push(
			`const attributes = [${entries.map(asAttribute).join(', ')}].filter(Boolean).join('');`,
		);
		attributes = '${attributes}';
	}

	let itemFields: string | undefined;
	if (content.item === true) {
		itemFields = `{ ${entries
			.map((e) => {
				const field = `${e.name}: ${e.source}`;
				return e.when ? `...(${e.when} ? { ${field} } : {})` : field;
			})
			.join(', ')} }`;
	} else if (content.item) {
		const object = content.objects?.[content.item];
		if (!object) {
			fail(`content.item "${content.item}" is not in content.objects`);
		} else {
			const spread = object.before ? [`${q(object.before)}: ''`] : [];
			const fields = object.fields.map(
				(f) => `...(${variable(f)} ? { ${f}: str(${variable(f)}) } : {})`,
			);
			itemFields = `{ ${[...spread, ...fields].join(', ')} }`;
		}
	}

	const helpers: string[] = [];
	const body = [...lines, itemFields ?? ''].join('\n');
	if (/\b(str|attr)\(/.test(body)) {
		helpers.push(
			'// Text as source code: a template literal when it spans lines.',
			"const str = (s: string) => s.includes('\\n') ? `\\`${s.replace(/[\\\\`]|\\$\\{/g, '\\\\$&')}\\`` : JSON.stringify(s);",
		);
	}
	if (/\battr\(/.test(body)) {
		helpers.push(
			'const attr = (s: string) => /["\\\\\\n]/.test(s) ? `{${str(s)}}` : `"${s}"`;',
		);
	}

	const tag = spec.name;
	return {
		lines: [...helpers, ...lines],
		jsx: children ? `<${tag}${attributes}>${children}</${tag}>` : `<${tag}${attributes} />`,
		itemFields,
		mapped,
		errors,
	};
}
