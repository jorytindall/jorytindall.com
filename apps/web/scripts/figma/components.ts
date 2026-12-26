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
