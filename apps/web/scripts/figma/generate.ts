import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import prettier from 'prettier';
import type ts from 'typescript';
import { buildTemplate } from './buildTemplate.ts';
import { components } from './components.ts';
import {
	CODE_ONLY_ICONS,
	ICON_BATCH_FILE,
	ICON_SOURCE,
	buildIconBatch,
	readIconNames,
	type IconSnapshot,
} from './icons.ts';
import { createProgram, readProps } from './readProps.ts';
import type { ComponentSpec, FigmaSnapshot } from './types.ts';

const here = path.dirname(fileURLToPath(import.meta.url));
export const webRoot = path.resolve(here, '../..');

export interface GeneratedFile {
	file: string;
	content: string;
	codeOnly: string[];
}

/** A wrapper's snippet uses the wrapped component's Figma properties, rules and defaults. */
function buildWrapper(
	program: ts.Program,
	spec: ComponentSpec,
	sourcePath: string,
	snapshot: FigmaSnapshot,
) {
	const inner = components.find((c) => c.name === spec.wraps?.name);
	if (!inner) throw new Error(`${spec.name} wraps ${spec.wraps?.name}, which is not mapped`);
	const own = Object.keys(snapshot[spec.nodeId].properties);
	if (own.length)
		throw new Error(`${spec.name} is a wrapper, so Figma can't add properties: ${own}`);
	const innerProps = readProps(program, path.join(webRoot, inner.source), inner.name);
	const innerIndex = (name: string) => innerProps.findIndex((p) => p.name === name);
	// Omit<> gives the props no stable order, so follow the wrapped component's.
	const props = readProps(program, sourcePath, spec.name)
		.sort((a, b) => innerIndex(a.name) - innerIndex(b.name))
		.map((p) => ({
			...p,
			defaultValue: p.defaultValue ?? innerProps[innerIndex(p.name)]?.defaultValue,
		}));
	return buildTemplate({ ...inner, ...spec }, props, snapshot[inner.nodeId].properties);
}

/** Builds every generated file in memory. Throws on the first component that drifted. */
export async function generateAll(): Promise<GeneratedFile[]> {
	const snapshot: FigmaSnapshot = JSON.parse(
		readFileSync(path.join(here, 'properties.json'), 'utf8'),
	);
	const prettierConfig = (await prettier.resolveConfig(path.join(webRoot, 'x.ts'))) ?? {};
	const out: GeneratedFile[] = [];
	const program = createProgram(components.map((c) => path.join(webRoot, c.source)));
	for (const spec of components) {
		const figma = snapshot[spec.nodeId];
		if (!figma)
			throw new Error(
				`${spec.name}: node ${spec.nodeId} is missing from properties.json. Run figma:sync.`,
			);
		const sourcePath = path.join(webRoot, spec.source);
		const { template, codeOnly } = spec.wraps
			? buildWrapper(program, spec, sourcePath, snapshot)
			: buildTemplate(
					spec,
					readProps(program, sourcePath, spec.name),
					figma.properties,
					(name) => {
						const found = components.find((c) => c.name === name);
						return (
							found && {
								spec: found,
								figma: snapshot[found.nodeId]?.properties ?? {},
							}
						);
					},
				);
		const file = path.join(path.dirname(sourcePath), `${spec.name}.figma.ts`);
		const content = await prettier.format(template, {
			...prettierConfig,
			plugins: [],
			filepath: file,
		});
		out.push({ file, content, codeOnly });
	}
	const iconSnapshot: IconSnapshot = JSON.parse(
		readFileSync(path.join(here, 'icons.json'), 'utf8'),
	);
	const iconFile = path.join(webRoot, ICON_BATCH_FILE);
	out.push({
		file: iconFile,
		content: await prettier.format(
			buildIconBatch(readIconNames(path.join(webRoot, ICON_SOURCE)), iconSnapshot),
			{ ...prettierConfig, plugins: [], filepath: iconFile },
		),
		codeOnly: CODE_ONLY_ICONS,
	});
	return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
	for (const { file, content, codeOnly } of await generateAll()) {
		writeFileSync(file, content);
		console.log(
			`${path.relative(webRoot, file)}  (code only: ${codeOnly.join(', ') || 'none'})`,
		);
	}
}
