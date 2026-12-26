import { readFileSync } from 'node:fs';
import ts from 'typescript';
import { FIGMA_FILE_URL, SOURCE_BASE_URL } from './components.ts';

/** `icons.json`: icon name → the node ID of its `Icon/<name>` component in Figma. */
export type IconSnapshot = Record<string, string>;

/** The parts of a Figma REST node that finding icons needs. */
export interface FigmaNode {
	id: string;
	name: string;
	type: string;
	children?: FigmaNode[];
}

/** Icons that exist in code only, on purpose. */
export const CODE_ONLY_ICONS = ['placeholder'];

/** The Figma page that holds the icon components. */
export const ICON_PAGE_ID = '1:2';

export const ICON_SOURCE = 'src/components/icon/icons.tsx';
export const ICON_BATCH_FILE = 'src/components/icon/Icon.figma.batch.json';

/** Collects every `Icon/<name>` component below a node, sorted by name. */
export function findIcons(root: FigmaNode): IconSnapshot {
	const found = new Map<string, string>();
	const visit = (node: FigmaNode) => {
		if (node.type === 'COMPONENT' && node.name.startsWith('Icon/')) {
			const name = node.name.slice('Icon/'.length);
			if (found.has(name)) throw new Error(`Figma has two components named ${node.name}`);
			found.set(name, node.id);
		}
		node.children?.forEach(visit);
	};
	visit(root);
	return Object.fromEntries([...found].sort(([a], [b]) => (a < b ? -1 : 1)));
}

/** Reads the keys of the `icons` object. Node can't import it, because it is TSX. */
export function readIconNames(file: string): string[] {
	const source = ts.createSourceFile(
		file,
		readFileSync(file, 'utf8'),
		ts.ScriptTarget.Latest,
		true,
		ts.ScriptKind.TSX,
	);
	for (const node of source.statements) {
		if (!ts.isVariableStatement(node)) continue;
		for (const decl of node.declarationList.declarations) {
			if (decl.name.getText() !== 'icons' || !decl.initializer) continue;
			const value = ts.isSatisfiesExpression(decl.initializer)
				? decl.initializer.expression
				: decl.initializer;
			if (!ts.isObjectLiteralExpression(value)) continue;
			return value.properties.map((p) => {
				if (!p.name || !(ts.isIdentifier(p.name) || ts.isStringLiteral(p.name))) {
					throw new Error(`${file}: icon names must be plain keys`);
				}
				return p.name.text;
			});
		}
	}
	throw new Error(`${file} has no icons object`);
}

/**
 * Builds the Code Connect batch file: one entry per icon, all rendered by
 * Icon.figma.batch.ts. Throws when an icon exists on one side only.
 */
export function buildIconBatch(names: string[], figma: IconSnapshot): string {
	const mapped = names.filter((n) => !CODE_ONLY_ICONS.includes(n));
	const errors = [
		...mapped.filter((n) => !figma[n]).map((n) => `Icon "${n}" has no Icon/${n} in Figma`),
		...Object.keys(figma)
			.filter((n) => !mapped.includes(n))
			.map((n) => `Figma's Icon/${n} is not in icons.tsx`),
	];
	if (errors.length) {
		throw new Error(`Icons are out of sync with Figma:\n- ${errors.join('\n- ')}`);
	}
	return JSON.stringify({
		templateFile: './Icon.figma.batch.ts',
		components: mapped.sort().map((name) => ({
			name,
			component: 'Icon',
			source: `${SOURCE_BASE_URL}src/components/icon/Icon.tsx`,
			url: `${FIGMA_FILE_URL}?node-id=${figma[name].replace(':', '-')}`,
		})),
	});
}
