import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { generateAll, webRoot } from './generate.ts';

describe('Figma Code Connect templates', () => {
	it('match the component props and the Figma snapshot', async () => {
		// generateAll throws if any component's props and Figma properties disagree.
		for (const { file, content } of await generateAll()) {
			expect(
				readFileSync(file, 'utf8'),
				`${path.relative(webRoot, file)} is stale: run figma:generate`,
			).toBe(content);
		}
	});
});
