import type { CodeProp, ComponentSpec, FigmaProperty } from './types.ts';
import { buildContentTemplate } from './buildContentTemplate.ts';
import { FIGMA_FILE_URL, SOURCE_BASE_URL } from './components.ts';

export interface BuildResult {
	template: string;
	/** Code props with no Figma property. Expected for handlers and plumbing; listed for review. */
	codeOnly: string[];
}

const q = (s: string) => `'${s.replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
const ident = (s: string) => (/^[A-Za-z_$][\w$]*$/.test(s) ? s : q(s));

/** A bare attribute when on, or `name={false}` when off for a prop that defaults to true. */
const booleanAttr = (name: string, v: string, gate: string, defaultValue?: string) =>
	defaultValue === 'true'
		? `\${${[`!${v}`, gate].filter(Boolean).join(' && ')} ? ' ${name}={false}' : ''}`
		: `\${${[v, gate].filter(Boolean).join(' && ')} ? ' ${name}' : ''}`;

/**
 * Builds a parserless Code Connect template for one component. Throws when code and Figma
 * disagree, so drift fails CI instead of producing a snippet that does not compile.
 */
export function buildTemplate(
	spec: ComponentSpec,
	codeProps: CodeProp[],
	figma: Record<string, FigmaProperty>,
	findComponent: Parameters<typeof buildContentTemplate>[3] = () => undefined,
): BuildResult {
	const { content } = spec;
	if (content) {
		const built = buildContentTemplate({ ...spec, content }, codeProps, figma, findComponent);
		failOnDrift(spec, built.errors);
		return {
			template: render(spec, codeProps, built.lines.join('\n'), built.jsx, built.itemFields),
			codeOnly: codeProps.map((p) => p.name).filter((n) => !built.mapped.has(n)),
		};
	}
	const errors: string[] = [];
	const byName = new Map(codeProps.map((p) => [p.name, p]));
	const lines: string[] = [];
	// Instance swaps can depend on variant values (onlyWhen), so they are declared last.
	const lateLines: string[] = [];
	const attrs: string[] = [];
	const figmaOnlyAttrs: string[] = [];
	const mapped = new Set<string>();
	const order = (n: string) => {
		const i = codeProps.findIndex((p) => p.name === n);
		return i === -1 ? Infinity : i;
	};
	// Snippet props follow the order of the code's Props interface.
	const figmaEntries = Object.entries(figma).sort(([a], [b]) => order(a) - order(b));

	for (const [figmaName, prop] of figmaEntries) {
		// A Figma boolean `show <prop>` hides an optional prop's layer; the prop's own entry reads it.
		const shown = /^show (.+)$/.exec(figmaName)?.[1];
		if (shown && prop.type === 'BOOLEAN') {
			if (!figma[shown]) {
				errors.push(
					`Figma property "${figmaName}" has no "${shown}" property to show or hide`,
				);
			}
			continue;
		}
		const code = byName.get(figmaName);
		const figmaOnlyProp = spec.figmaOnlyProps?.[figmaName];
		if (figmaOnlyProp) {
			if (code) {
				errors.push(
					`figmaOnlyProps.${figmaName}: ${spec.name}Props has this prop, so map it`,
				);
				continue;
			}
			const options = prop.variantOptions ?? [];
			const listed = Object.keys(figmaOnlyProp);
			if ([...options].sort().join() !== [...listed].sort().join()) {
				errors.push(
					`figmaOnlyProps.${figmaName} lists ${listed.join(', ')} but Figma has ${options.join(', ') || 'no variants'}`,
				);
				continue;
			}
			if (Object.values(figmaOnlyProp).some(Boolean)) {
				const v = figmaName.replace(/\W/g, '_');
				const entries = Object.entries(figmaOnlyProp).map(
					([o, attr]) => `\t${ident(o)}: ${q(attr && ` ${attr}`)},`,
				);
				lines.push(
					`const ${v} = instance.getEnum(${q(figmaName)}, {\n${entries.join('\n')}\n});`,
				);
				figmaOnlyAttrs.push(`\${${v} ?? ''}`);
			}
			continue;
		}
		if (!code) {
			errors.push(`Figma property "${figmaName}" has no matching ${spec.name}Props prop`);
			continue;
		}
		mapped.add(figmaName);
		const v = figmaName.replace(/\W/g, '_');
		const when = spec.onlyWhen?.[figmaName];
		const gateVar = when?.prop.replace(/\W/g, '_');
		const gate = when
			? `${gateVar} && [${when.values.map(q).join(', ')}].includes(${gateVar})`
			: '';

		if (prop.type === 'VARIANT' && code.isBoolean) {
			// Figma shows a variant whose values are true and false as a toggle.
			const options = prop.variantOptions ?? [];
			if (options.length !== 2 || !options.includes('true') || !options.includes('false')) {
				errors.push(
					`${spec.name}.${figmaName} is boolean in code, so its Figma variant must be true/false`,
				);
				continue;
			}
			lines.push(
				`const ${v} = instance.getEnum(${q(figmaName)}, { true: true, false: false });`,
			);
			attrs.push(booleanAttr(figmaName, v, gate, code.defaultValue));
		} else if (prop.type === 'BOOLEAN' && spec.objectProps?.[figmaName]) {
			lines.push(`const ${v} = instance.getBoolean(${q(figmaName)});`);
			attrs.push(
				`\${${[v, gate].filter(Boolean).join(' && ')} ? ${q(` ${figmaName}={${spec.objectProps[figmaName]}}`)} : ''}`,
			);
		} else if (prop.type === 'BOOLEAN' && !code.isBoolean) {
			errors.push(`${spec.name}.${figmaName} is a Figma boolean but not boolean in code`);
		} else if (prop.type === 'VARIANT') {
			const options = prop.variantOptions ?? [];
			const figmaOnly = spec.figmaOnlyOptions?.[figmaName] ?? [];
			const codeValues = code.values;
			if (!codeValues) {
				errors.push(
					`${spec.name}.${figmaName} is a Figma variant but not a string union in code`,
				);
				continue;
			}
			for (const o of options) {
				if (!codeValues.includes(o) && !figmaOnly.includes(o)) {
					errors.push(
						`Figma ${spec.name} ${figmaName}="${o}" has no code value (add it in code, or list it in figmaOnlyOptions)`,
					);
				}
			}
			for (const c of codeValues) {
				if (!options.includes(c))
					errors.push(`Code ${spec.name} ${figmaName}="${c}" has no Figma variant`);
			}
			const entries = options.map(
				(o) => `\t${ident(o)}: ${figmaOnly.includes(o) ? 'undefined' : q(o)},`,
			);
			lines.push(
				`const ${v} = instance.getEnum(${q(figmaName)}, {\n${entries.join('\n')}\n});`,
			);
			const derived = spec.derivedDefaults?.[figmaName];
			let defaultCheck = code.defaultValue ? `${v} !== ${q(code.defaultValue)}` : '';
			if (derived) {
				const from = derived.from.replace(/\W/g, '_');
				const expr = Object.entries(derived.map).reduceRight(
					(acc, [k, val]) => `${from} === ${q(k)} ? ${q(val)} : ${acc}`,
					derived.otherwise === undefined ? from : q(derived.otherwise),
				);
				defaultCheck = `${v} !== (${expr})`;
				if (!figma[derived.from])
					errors.push(
						`derivedDefaults.${figmaName}: Figma has no "${derived.from}" property`,
					);
			}
			const conds = [v, defaultCheck, gate].filter(Boolean);
			attrs.push(`\${${conds.join(' && ')} ? figma.code\` ${figmaName}="\${${v}}"\` : ''}`);
		} else if (prop.type === 'BOOLEAN') {
			lines.push(`const ${v} = instance.getBoolean(${q(figmaName)});`);
			attrs.push(booleanAttr(figmaName, v, gate, code.defaultValue));
		} else if (prop.type === 'TEXT') {
			lines.push(`const ${v} = instance.getString(${q(figmaName)});`);
			if (figmaName !== 'children') {
				attrs.push(
					figma[`show ${figmaName}`]
						? `\${instance.getBoolean(${q(`show ${figmaName}`)}) ? figma.code\` ${figmaName}="\${${v}}"\` : ''}`
						: code.defaultValue
							? `\${${v} !== ${q(code.defaultValue)} ? figma.code\` ${figmaName}="\${${v}}"\` : ''}`
							: ` ${figmaName}="\${${v}}"`,
				);
			}
		} else if (prop.type === 'SLOT') {
			if (!code.isNode) {
				errors.push(
					`${spec.name}.${figmaName} is a slot in Figma but not a ReactNode in code`,
				);
				continue;
			}
			lines.push(`const ${v} = instance.getSlot(${q(figmaName)});`);
			if (figmaName !== 'children') {
				attrs.push(`\${${v}?.length ? figma.code\` ${figmaName}={\${${v}}}\` : ''}`);
			}
		} else if (prop.type === 'INSTANCE_SWAP') {
			if (!code.isNode) {
				errors.push(
					`${spec.name}.${figmaName} is an instance swap in Figma but not a ReactNode in code`,
				);
				continue;
			}
			lateLines.push(`let ${v};`);
			const body = `const swap = instance.getInstanceSwap(${q(figmaName)});\n\tif (swap && swap.type === 'INSTANCE') {\n\t\t${v} = swap.executeTemplate().example;\n\t}`;
			lateLines.push(
				gate ? `if (${gate}) {\n\t${body.replace(/\n/g, '\n\t')}\n}` : `{\n\t${body}\n}`,
			);
			attrs.push(`\${${v} ? figma.code\` ${figmaName}={\${${v}}}\` : ''}`);
		}
	}

	for (const [k, d] of Object.entries(spec.derivedProps ?? {})) {
		const code = byName.get(k);
		const from = figma[d.from];
		if (!code?.values) {
			errors.push(`derivedProps.${k}: ${spec.name}Props has no string-union "${k}" prop`);
			continue;
		}
		if (from?.type !== 'VARIANT') {
			errors.push(`derivedProps.${k}: Figma has no "${d.from}" variant`);
			continue;
		}
		for (const o of from.variantOptions ?? []) {
			const value = d.map[o] ?? o;
			if (!code.values.includes(value))
				errors.push(
					`derivedProps.${k}: ${d.from}="${o}" gives ${k}="${value}", not a code value`,
				);
		}
		mapped.add(k);
		const v = k.replace(/\W/g, '_');
		const src = d.from.replace(/\W/g, '_');
		const expr = Object.entries(d.map).reduceRight(
			(acc, [key, val]) => `${src} === ${q(key)} ? ${q(val)} : ${acc}`,
			src,
		);
		lines.push(`const ${v} = ${expr};`);
		const conds = [v, code.defaultValue ? `${v} !== ${q(code.defaultValue)}` : ''].filter(
			Boolean,
		);
		attrs.unshift(`\${${conds.join(' && ')} ? figma.code\` ${k}="\${${v}}"\` : ''}`);
	}

	let childrenExpr = '';
	if (figma.children?.type === 'TEXT') {
		childrenExpr = 'children';
	} else if (figma.children?.type === 'SLOT') {
		childrenExpr = "children ?? ''";
	} else if (spec.children) {
		mapped.add('children');
		lines.push(`const childrenText = instance.findText(${q(spec.children.layer)});`);
		lines.push(
			`const children = childrenText.type === 'TEXT' ? childrenText.textContent : ${q(spec.children.fallback)};`,
		);
		childrenExpr = 'children';
	}
	for (const [k, val] of Object.entries(spec.staticProps ?? {})) {
		mapped.add(k);
		attrs.unshift(typeof val === 'string' ? ` ${k}="${val}"` : ` ${k}={${val.expression}}`);
	}
	attrs.push(...figmaOnlyAttrs);
	for (const k of Object.keys(spec.objectProps ?? {})) {
		if (figma[k]?.type !== 'BOOLEAN')
			errors.push(`objectProps.${k}: Figma has no "${k}" boolean`);
	}
	for (const k of Object.keys(spec.figmaOnlyProps ?? {})) {
		if (!figma[k]) errors.push(`figmaOnlyProps.${k}: Figma has no "${k}" property`);
	}
	for (const [k, w] of Object.entries(spec.onlyWhen ?? {})) {
		if (!figma[k]) errors.push(`onlyWhen.${k}: Figma has no "${k}" property`);
		if (!figma[w.prop]) errors.push(`onlyWhen.${k}: Figma has no "${w.prop}" property`);
	}
	failOnDrift(spec, errors);

	const tag = spec.name;
	const jsx = childrenExpr
		? `<${tag}${attrs.join('')}>\${${childrenExpr}}</${tag}>`
		: `<${tag}${attrs.join('')} />`;
	return {
		template: render(spec, codeProps, [...lines, ...lateLines].join('\n'), jsx),
		codeOnly: codeProps.map((p) => p.name).filter((n) => !mapped.has(n)),
	};
}

function failOnDrift(spec: ComponentSpec, errors: string[]) {
	if (errors.length)
		throw new Error(`${spec.name} is out of sync with Figma:\n- ${errors.join('\n- ')}`);
}

/** The template file around a snippet. `itemFields` is what a parent's list reads from it. */
function render(
	spec: ComponentSpec,
	codeProps: CodeProp[],
	declarations: string,
	jsx: string,
	itemFields?: string,
) {
	const instanceLines = spec.wraps
		? `const wrapped = figma.selectedInstance.findInstance(${q(spec.wraps.layer)});
if (wrapped.type !== 'INSTANCE') throw new Error(${q(`${spec.name} has no ${spec.wraps.layer} layer`)});
const instance = wrapped;`
		: 'const instance = figma.selectedInstance;';
	// A component with nothing to read (NowPlaying) has no use for the instance.
	const body =
		declarations.includes('instance') || spec.wraps
			? `${instanceLines}\n\n${declarations}`
			: declarations;
	return `// url=${FIGMA_FILE_URL}?node-id=${spec.nodeId.replace(':', '-')}
// source=${SOURCE_BASE_URL}${spec.source}
// component=${spec.name}
// Generated by \`pnpm --filter web figma:generate\` from ${codeProps.length ? `${spec.name}Props` : spec.name} and Figma. Do not edit.
import figma from 'figma';

${body}

export default {
	example: figma.code\`${jsx}\`,
	imports: [${q(`import { ${spec.name} } from '${spec.importFrom}';`)}],
	id: ${q(spec.name.replace(/([a-z])([A-Z])/g, '$1-$2').toLowerCase())},
	metadata: { nestable: true${itemFields ? `, props: { fields: ${itemFields} }` : ''} },
};
`;
}
