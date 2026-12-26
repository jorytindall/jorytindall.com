import type { ComponentSpec } from './types.ts';

/**
 * Components that have a Figma counterpart. Everything else about each mapping is read from
 * the component's TypeScript props and the Figma snapshot: a prop is mapped when Figma has a
 * property of the same name, so code-only props (onClick, className, register…) never appear.
 */
export const components: ComponentSpec[] = [
	{
		name: 'Button',
		source: 'src/components/button/Button.tsx',
		importFrom: 'components/button',
		nodeId: '1492:762',
		children: { layer: 'Call to action', fallback: 'Label' },
		figmaOnlyOptions: { iconPosition: ['none'] },
		onlyWhen: { icon: { prop: 'iconPosition', values: ['leading', 'trailing', 'only'] } },
	},
	{
		name: 'Badge',
		source: 'src/components/badge/index.tsx',
		importFrom: 'components/badge',
		nodeId: '1491:758',
		children: { layer: 'Badge', fallback: 'Badge' },
		// Mirrors `appearance ?? (variant === 'inverse' ? 'filled' : 'outlined')` in Badge.
		derivedDefaults: {
			appearance: { from: 'variant', map: { inverse: 'filled' }, otherwise: 'outlined' },
		},
	},
	{
		name: 'TextArrow',
		source: 'src/components/button/TextArrow.tsx',
		importFrom: 'components/button',
		nodeId: '1479:968',
		children: { layer: 'Text', fallback: 'Read more' },
		staticProps: { href: '#' },
	},
	{
		name: 'Headline',
		source: 'src/components/typography/Headline.tsx',
		importFrom: 'components/typography',
		nodeId: '3894:278',
		// Figma has size only. The snippet sets tag to match (mega → h1), and size is then
		// left out because Headline defaults it to the tag.
		derivedProps: { tag: { from: 'size', map: { mega: 'h1' } } },
		derivedDefaults: { size: { from: 'size', map: { mega: 'h1' } } },
	},
	{
		name: 'Paragraph',
		source: 'src/components/typography/Body.tsx',
		importFrom: 'components/typography',
		nodeId: '3894:297',
	},
	{
		name: 'InlineLink',
		source: 'src/components/typography/InlineLink.tsx',
		importFrom: 'components/typography',
		nodeId: '3894:304',
		staticProps: { href: '#' },
	},
];

export const FIGMA_FILE_KEY = 'bh20MATal2g0XRfQVYFZV9';
export const FIGMA_FILE_URL = `https://www.figma.com/design/${FIGMA_FILE_KEY}/Jory-Tindall`;
export const SOURCE_BASE_URL = 'https://github.com/jorytindall/jorytindall.com/blob/main/apps/web/';
