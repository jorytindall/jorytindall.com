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
		name: 'BentoItem',
		source: 'src/components/bento/BentoItem.tsx',
		importFrom: 'components/bento',
		nodeId: '3897:1296',
		// padding, gap and isJustified are set on the slot in Figma: as variants they would
		// multiply background × size to 1,250.
		objectProps: { image: "{ src: '/image.jpg', alt: '' }" },
	},
	{
		name: 'BentoBox',
		source: 'src/components/bento/BentoBox.tsx',
		importFrom: 'components/bento',
		nodeId: '3897:1348',
	},
	{
		name: 'StatCard',
		source: 'src/components/personal-stats/shared/StatCard.tsx',
		importFrom: 'components/personal-stats/shared',
		nodeId: '3897:2012',
	},
	{
		name: 'NowPlaying',
		source: 'src/components/now-playing/NowPlaying.tsx',
		importFrom: 'components/now-playing',
		nodeId: '3897:2445',
	},
	{
		name: 'StravaStats',
		source: 'src/components/personal-stats/strava/StravaStats.tsx',
		importFrom: 'components/personal-stats/strava',
		nodeId: '3897:2878',
		staticProps: { input: { expression: 'stravaStats' } },
	},
	{
		name: 'SpotifyStats',
		source: 'src/components/personal-stats/spotify/SpotifyStats.tsx',
		importFrom: 'components/personal-stats/spotify',
		nodeId: '3897:2929',
		staticProps: { input: { expression: 'spotifyStats' } },
	},
	{
		name: 'PersonalStats',
		source: 'src/components/personal-stats/PersonalStats.tsx',
		importFrom: 'components/personal-stats',
		nodeId: '3897:3041',
		staticProps: { input: { expression: 'personalStats' } },
	},
	{
		name: 'Banner',
		source: 'src/components/banner/Banner.tsx',
		importFrom: 'components/banner',
		nodeId: '675:212',
		content: { text: ['title'], values: { content: 'content' } },
	},
	{
		name: 'Blockquote',
		source: 'src/components/blockquote/index.tsx',
		importFrom: 'components/blockquote',
		nodeId: '3897:2624',
		content: { stripQuotes: ['children'] },
	},
	{
		name: 'Callout',
		source: 'src/components/callout/Callout.tsx',
		importFrom: 'components/callout',
		nodeId: '3897:3215',
		content: { text: ['headline', 'subtitle'] },
	},
	{
		name: 'CodeBlock',
		source: 'src/components/code/CodeBlock.tsx',
		importFrom: 'components/code',
		nodeId: '3897:3223',
		content: { text: ['description'], values: { language: '"tsx"' } },
	},
	{
		name: 'FeatureItem',
		source: 'src/components/features/FeatureItem.tsx',
		importFrom: 'components/features',
		nodeId: '3897:3230',
		content: { text: ['title', 'description'], values: { image: 'image' }, item: true },
	},
	{
		name: 'Features',
		source: 'src/components/features/Features.tsx',
		importFrom: 'components/features',
		nodeId: '3897:3236',
		content: { prop: 'input', items: { featureItems: { component: 'FeatureItem' } } },
	},
	{
		name: 'FigmaEmbed',
		source: 'src/components/figma-embed/FigmaEmbed.tsx',
		importFrom: 'components/figma-embed',
		nodeId: '3897:3334',
		content: {
			prop: 'input',
			text: ['title', 'description'],
			values: { figmaUrl: "'https://www.figma.com/design/...'" },
		},
	},
	{
		name: 'GalleryItem',
		source: 'src/components/gallery/GalleryItem.tsx',
		importFrom: 'components/gallery',
		nodeId: '3897:1350',
		// The caption is a field of the image, and a Gallery's images are those same objects.
		content: {
			text: ['caption'],
			objects: { image: { fields: ['caption'], before: '...image' } },
			item: 'image',
		},
	},
	{
		name: 'FullWidthImage',
		source: 'src/components/gallery/FullWidthImage.tsx',
		importFrom: 'components/gallery',
		nodeId: '3897:1354',
		content: {
			prop: 'input',
			values: { image: 'image', alternativeText: "'Describe the image'" },
		},
	},
	{
		name: 'Gallery',
		source: 'src/components/gallery/Gallery.tsx',
		importFrom: 'components/gallery',
		nodeId: '3897:2614',
		content: { prop: 'input', items: { images: { component: 'GalleryItem' } } },
	},
	{
		name: 'ImpactItem',
		source: 'src/components/impact/ImpactItem.tsx',
		importFrom: 'components/impact',
		nodeId: '3897:3250',
		content: { text: ['description'], item: true },
	},
	{
		name: 'Impact',
		source: 'src/components/impact/Impact.tsx',
		importFrom: 'components/impact',
		nodeId: '3897:3254',
		content: {
			prop: 'input',
			text: ['title'],
			items: { impacts: { component: 'ImpactItem' } },
		},
	},
	{
		name: 'Playlist',
		source: 'src/components/audio/playlist/index.tsx',
		importFrom: 'components/audio',
		nodeId: '3897:3477',
		// Figma's `tracks` variant only says whether there is more than one track.
		content: {
			objects: {
				tracks: {
					fields: ['title', 'artist'],
					after: 'file',
					list: true,
					rest: { multiple: '...moreTracks', single: '' },
				},
			},
		},
	},
	{
		name: 'ResultsItem',
		source: 'src/components/results/ResultsItem.tsx',
		importFrom: 'components/results',
		nodeId: '3897:3298',
		figmaOnlyOptions: { direction: ['none'] },
		content: { text: ['metric', 'headline', 'description'], item: true },
	},
	{
		name: 'Results',
		source: 'src/components/results/Results.tsx',
		importFrom: 'components/results',
		nodeId: '3897:3299',
		content: {
			prop: 'input',
			text: ['description'],
			items: {
				resultItems: {
					component: 'ResultsItem',
					rename: { direction: 'percentageDirection' },
				},
			},
		},
	},
	{
		name: 'Video',
		source: 'src/components/video/index.tsx',
		importFrom: 'components/video',
		nodeId: '3897:2623',
		content: { values: { youTubeId: '"VIDEO_ID"' } },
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
	{
		name: 'PageTitle',
		source: 'src/components/page-title/PageTitle.tsx',
		importFrom: 'components/page-title',
		nodeId: '390:45',
	},
	{
		name: 'Header',
		source: 'src/components/navigation/header/index.tsx',
		importFrom: 'components/navigation',
		nodeId: '3897:2219',
		staticProps: {
			personalStats: { expression: 'personalStats' },
			links: { expression: 'links' },
		},
		// Whether the menu is open is Header's own state.
		figmaOnlyProps: { overlay: { true: '', false: '' } },
	},
	{
		name: 'NavItem',
		source: 'src/components/navigation/header/NavItem.tsx',
		importFrom: 'components/navigation/header/NavItem',
		nodeId: '3897:1313',
		staticProps: { slug: '/portfolio' },
		// Active comes from the current path.
		figmaOnlyProps: { isActive: { true: '', false: '' } },
	},
	{
		name: 'ThemePicker',
		source: 'src/components/navigation/header/ThemePicker.tsx',
		importFrom: 'components/navigation/header/ThemePicker',
		nodeId: '3897:2043',
		// The theme comes from next-themes.
		figmaOnlyProps: { theme: { light: '', dark: '', system: '' } },
	},
	{
		name: 'Footer',
		source: 'src/components/navigation/footer/index.tsx',
		importFrom: 'components/navigation',
		nodeId: '54:89',
		staticProps: {
			socialLinks: { expression: 'socialLinks' },
			internalLinks: { expression: 'internalLinks' },
		},
	},
	{
		name: 'Person',
		source: 'src/components/person/index.tsx',
		importFrom: 'components/person',
		nodeId: '3897:1088',
		staticProps: { image: { expression: 'image' } },
	},
	{
		name: 'EventList',
		source: 'src/components/event/EventList.tsx',
		importFrom: 'components/event',
		nodeId: '3897:1112',
		staticProps: { events: { expression: 'events' } },
		// Code shows the message when `events` is empty.
		figmaOnlyProps: { isEmpty: { true: '', false: '' } },
	},
	{
		name: 'BlogTitle',
		source: 'src/components/blog/BlogTitle.tsx',
		importFrom: 'components/blog',
		nodeId: '3897:1297',
		objectProps: { featuredImage: 'featuredImage', categories: 'categories' },
	},
	{
		name: 'PortfolioTitle',
		source: 'src/components/portfolio/PortfolioTitle.tsx',
		importFrom: 'components/portfolio',
		nodeId: '391:2803',
		objectProps: {
			timeline: 'timeline',
			types: 'types',
			externalLink: 'externalLink',
			roles: 'roles',
			client: 'client',
			tools: 'tools',
			parentProject: 'parentProject',
			image: 'image',
		},
	},
	{
		name: 'PortfolioList',
		source: 'src/components/portfolio/PortfolioList.tsx',
		importFrom: 'components/portfolio',
		nodeId: '3897:3672',
		staticProps: { input: { expression: 'portfolioList' } },
	},
	{
		name: 'ProjectChapters',
		source: 'src/components/portfolio/ProjectChapters.tsx',
		importFrom: 'components/portfolio',
		nodeId: '3897:3692',
		staticProps: { chapters: { expression: 'chapters' } },
	},
	{
		name: 'NewsletterSubscriptionForm',
		source: 'src/components/newsletter-subscription/NewsletterSubscriptionForm.tsx',
		importFrom: 'components/newsletter-subscription',
		nodeId: '3898:416',
		figmaOnlyProps: { state: { default: '', error: '' } },
	},
	{
		name: 'PasswordGate',
		source: 'src/components/password-gate/PasswordGate.tsx',
		importFrom: 'components/password-gate',
		nodeId: '3898:451',
		figmaOnlyProps: { state: { default: '', error: '' } },
	},
	{
		name: 'Resume',
		source: 'src/components/resume/Resume.tsx',
		importFrom: 'components/resume',
		nodeId: '3898:1497',
		staticProps: { resume: { expression: 'resume' } },
	},
];

export const FIGMA_FILE_KEY = 'bh20MATal2g0XRfQVYFZV9';
export const FIGMA_FILE_URL = `https://www.figma.com/design/${FIGMA_FILE_KEY}/Jory-Tindall`;
export const SOURCE_BASE_URL = 'https://github.com/jorytindall/jorytindall.com/blob/main/apps/web/';
