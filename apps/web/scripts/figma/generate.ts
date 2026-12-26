import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import prettier from 'prettier';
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
import { readProps } from './readProps.ts';
import type { FigmaSnapshot } from './types.ts';

const here = path.dirname(fileURLToPath(import.meta.url));
export const webRoot = path.resolve(here, '../..');

export interface GeneratedFile {
	file: string;
	content: string;
	codeOnly: string[];
}

/** Builds every generated file in memory. Throws on the first component that drifted. */
export async function generateAll(): Promise<GeneratedFile[]> {
	const snapshot: FigmaSnapshot = JSON.parse(
		readFileSync(path.join(here, 'properties.json'), 'utf8'),
	);
	const prettierConfig = (await prettier.resolveConfig(path.join(webRoot, 'x.ts'))) ?? {};
	const out: GeneratedFile[] = [];
	for (const spec of components) {
		const figma = snapshot[spec.nodeId];
		if (!figma)
			throw new Error(
				`${spec.name}: node ${spec.nodeId} is missing from properties.json. Run figma:sync.`,
			);
		const sourcePath = path.join(webRoot, spec.source);
		const { template, codeOnly } = buildTemplate(
			spec,
			readProps(sourcePath, spec.name),
			figma.properties,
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
