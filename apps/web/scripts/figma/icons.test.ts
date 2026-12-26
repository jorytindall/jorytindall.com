import { describe, expect, it } from 'vitest';
import { buildIconBatch, findIcons } from './icons.ts';

describe('findIcons', () => {
	it('finds Icon/ components at any depth and nothing else', () => {
		const component = (id: string, name: string) => ({ id, name, type: 'COMPONENT' });
		expect(
			findIcons({
				id: '1:2',
				name: 'Components',
				type: 'CANVAS',
				children: [
					component('1:4', 'Icon/sun'),
					component('1:5', 'Logo'),
					{
						id: '1:6',
						name: 'Icons',
						type: 'SECTION',
						children: [component('1:7', 'Icon/moon')],
					},
					{ id: '1:8', name: 'Icon/sun', type: 'INSTANCE' },
				],
			}),
		).toEqual({ moon: '1:7', sun: '1:4' });
	});
});

describe('buildIconBatch', () => {
	it('links each icon to its Figma node', () => {
		const batch = JSON.parse(buildIconBatch(['placeholder', 'sun'], { sun: '1:4' }));
		expect(batch.components).toHaveLength(1);
		expect(batch.components[0]).toMatchObject({ name: 'sun', component: 'Icon' });
		expect(batch.components[0].url).toMatch(/node-id=1-4$/);
	});

	it('fails when an icon exists on one side only', () => {
		expect(() => buildIconBatch(['sun'], {})).toThrow('Icon "sun" has no Icon/sun in Figma');
		expect(() => buildIconBatch([], { moon: '1:7' })).toThrow('Icon/moon is not in icons.tsx');
	});
});
