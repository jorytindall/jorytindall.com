import { writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { FIGMA_FILE_KEY, components } from './components.ts';
import { ICON_PAGE_ID, findIcons, type FigmaNode } from './icons.ts';
import type { FigmaProperty, FigmaSnapshot } from './types.ts';

/**
 * Pulls each mapped component's property definitions into properties.json and the icon
 * components into icons.json, so figma:generate and the drift test run offline. Needs FIGMA_ACCESS_TOKEN (File content read).
 */
const token = process.env.FIGMA_ACCESS_TOKEN;
if (!token) throw new Error('FIGMA_ACCESS_TOKEN is not set. Run through `infisical run --`.');

const ids = components.map((c) => c.nodeId).join(',');
const res = await fetch(
	`https://api.figma.com/v1/files/${FIGMA_FILE_KEY}/nodes?ids=${encodeURIComponent(ids)}`,
	{
		headers: { 'X-Figma-Token': token },
	},
);
if (!res.ok) throw new Error(`Figma API ${res.status}: ${await res.text()}`);
const body = (await res.json()) as {
	nodes: Record<
		string,
		{
			document: {
				name: string;
				componentPropertyDefinitions?: Record<string, FigmaProperty>;
			};
		} | null
	>;
};

const snapshot: FigmaSnapshot = {};
for (const spec of components) {
	const node = body.nodes[spec.nodeId];
	if (!node) throw new Error(`${spec.name}: Figma node ${spec.nodeId} not found`);
	const properties: Record<string, FigmaProperty> = {};
	for (const [key, def] of Object.entries(node.document.componentPropertyDefinitions ?? {})) {
		properties[key.replace(/#.*$/, '')] =
			def.type === 'VARIANT'
				? { type: def.type, variantOptions: def.variantOptions }
				: { type: def.type };
	}
	snapshot[spec.nodeId] = { name: node.document.name, properties };
}

const file = path.join(path.dirname(fileURLToPath(import.meta.url)), 'properties.json');
writeFileSync(file, `${JSON.stringify(snapshot, null, '\t')}\n`);
console.log(`Wrote ${Object.keys(snapshot).length} components to ${path.basename(file)}`);

// Depth 3 reaches icons on the page itself or inside a section.
const iconRes = await fetch(
	`https://api.figma.com/v1/files/${FIGMA_FILE_KEY}/nodes?ids=${encodeURIComponent(ICON_PAGE_ID)}&depth=3`,
	{ headers: { 'X-Figma-Token': token } },
);
if (!iconRes.ok) throw new Error(`Figma API ${iconRes.status}: ${await iconRes.text()}`);
const iconBody = (await iconRes.json()) as {
	nodes: Record<string, { document: FigmaNode } | null>;
};
const page = iconBody.nodes[ICON_PAGE_ID];
if (!page) throw new Error(`Figma page ${ICON_PAGE_ID} not found`);
const icons = findIcons(page.document);
const iconFile = path.join(path.dirname(file), 'icons.json');
writeFileSync(iconFile, `${JSON.stringify(icons, null, '\t')}\n`);
console.log(`Wrote ${Object.keys(icons).length} icons to ${path.basename(iconFile)}`);
