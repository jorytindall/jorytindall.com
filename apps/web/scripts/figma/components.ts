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
	{
		name: 'Label',
		source: 'src/components/form/Label.tsx',
		importFrom: 'components/form',
		nodeId: '366:370',
	},
	{
		name: 'FieldError',
		source: 'src/components/form/FieldError.tsx',
		importFrom: 'components/form',
		nodeId: '3897:2052',
	},
	{
		name: 'Input',
		source: 'src/components/form/Input.tsx',
		importFrom: 'components/form',
		nodeId: '3897:2074',
		staticProps: { name: 'name' },
		// Focus comes from the browser and the error from react-hook-form.
		figmaOnlyProps: { state: { default: '', focus: '', error: 'errors={errors}' } },
	},
	{
		name: 'TextArea',
		source: 'src/components/form/TextArea.tsx',
		importFrom: 'components/form',
		nodeId: '3897:2109',
		staticProps: { name: 'name' },
		// Focus comes from the browser and the error from react-hook-form.
		figmaOnlyProps: { state: { default: '', focus: '', error: 'errors={errors}' } },
	},
	{
		name: 'Tabs',
		source: 'src/components/tabs/Tabs.tsx',
		importFrom: 'components/tabs',
		nodeId: '3897:2669',
		staticProps: { defaultValue: 'tab' },
	},
	{
		name: 'TabsList',
		source: 'src/components/tabs/TabsList.tsx',
		importFrom: 'components/tabs',
		nodeId: '3897:2657',
	},
	{
		name: 'TabsTrigger',
		source: 'src/components/tabs/TabsTrigger.tsx',
		importFrom: 'components/tabs',
		nodeId: '3897:2656',
		staticProps: { value: 'tab' },
		// Code sets the active tab from the value selected in Tabs.
		figmaOnlyProps: { state: { active: '', inactive: '' } },
	},
	{
		name: 'TabsContent',
		source: 'src/components/tabs/TabsContent.tsx',
		importFrom: 'components/tabs',
		nodeId: '3897:2665',
		staticProps: { value: 'tab' },
	},
	{
		name: 'ListItem',
		source: 'src/components/list/list-item/index.tsx',
		importFrom: 'components/list',
		nodeId: '3897:2687',
		// Only a linked item has a hover style.
		figmaOnlyProps: { state: { default: '', hover: 'link="#"' } },
	},
	{
		name: 'Avatar',
		source: 'src/components/avatar/Avatar.tsx',
		importFrom: 'components/avatar',
		nodeId: '30:14',
	},
	{
		name: 'AvatarLink',
		source: 'src/components/avatar/AvatarLink.tsx',
		importFrom: 'components/avatar',
		nodeId: '3897:2815',
	},
	{
		name: 'Carousel',
		source: 'src/components/carousel/Carousel.tsx',
		importFrom: 'components/carousel',
		nodeId: '3897:2877',
		// Which slide is up is runtime state; a single slide renders without controls.
		figmaOnlyProps: { position: { start: '', middle: '', end: '', single: '' } },
	},
	{
		name: 'ButtonGroup',
		source: 'src/components/button/ButtonGroup.tsx',
		importFrom: 'components/button',
		nodeId: '3897:2820',
	},
	{
		name: 'DownloadButton',
		source: 'src/components/button/DownloadButton.tsx',
		importFrom: 'components/button',
		nodeId: '3897:2827',
		wraps: { name: 'Button', layer: 'Button' },
		staticProps: { assetRef: 'file-id-pdf' },
	},
];

export const FIGMA_FILE_KEY = 'bh20MATal2g0XRfQVYFZV9';
export const FIGMA_FILE_URL = `https://www.figma.com/design/${FIGMA_FILE_KEY}/Jory-Tindall`;
export const SOURCE_BASE_URL = 'https://github.com/jorytindall/jorytindall.com/blob/main/apps/web/';
