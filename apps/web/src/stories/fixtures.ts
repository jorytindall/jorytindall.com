import type { PortableTextBlock } from '@portabletext/react';
/*
 * Shared fixtures for Storybook stories.
 *
 * Shaped like real GROQ results, so components get the same props they get on the
 * site. Image and file references point at published assets in the public Sanity
 * dataset (project j9ccckrc, production) — `getSanityImageUrl` turns them into
 * cdn.sanity.io URLs without a network call, and the browser loads them from the CDN.
 * Only assets from public, non-password-protected documents belong here.
 */

const image = (ref: string, alternativeText: string) => ({
	_type: 'mainImage',
	alternativeText,
	caption: alternativeText,
	asset: { _type: 'reference', _ref: ref },
});

export const images = {
	snaps: image(
		'image-d9d9962b44fa59e4b167533866f7ab10385a83c6-2000x1250-png',
		'Snaps digital mockups',
	),
	jove: image(
		'image-98a495c4cd8e652748e7ef5a403defca873b0be9-2000x1250-jpg',
		'Jove Design System',
	),
	creativeInsights: image(
		'image-891d1f7134d2eafb3b3a05db1318ef14c5ac1170-2000x1250-jpg',
		'Creative Insights',
	),
	figmaDom: image(
		'image-5fdfc31d4283c0eef86873233c8b895c68a1c170-2000x1250-png',
		'Figma, the DOM, and You!',
	),
	blogStitches: image(
		'image-d445f0f476d91b6c8c52fac7c325046e8997d640-960x540-jpg',
		'Stitches + Figma = Design System Greatness',
	),
	personJory: image(
		'image-91a71ec90ef439b68f5fd40162af1d0f8caa829e-1000x1000-jpg',
		'Jory Tindall',
	),
	personJun: image('image-b95276fb19b3082ef289d7705815e6c949141bc9-581x581-jpg', 'Jun Iida'),
};

export const galleryImages = [
	images.snaps,
	images.jove,
	images.creativeInsights,
	images.figmaDom,
].map((img, i) => ({ ...img, _key: `gallery-${i}` }));

/** Two live recordings from the public dataset, as `playlist` tracks. */
export const tracks = [
	{
		title: 'King Hubris',
		artist: 'Jory Tindall',
		file: { asset: { _ref: 'file-132829f88ca336c39d21cc2368c8478041b387e5-mp3' } },
	},
	{
		title: 'Peak Viewing Hour',
		artist: 'Jory Tindall',
		file: { asset: { _ref: 'file-13f606391ed9a1c64a4b92785fdd5fe4ec839a20-mp3' } },
	},
];

let keyCounter = 0;
const key = () => `k${++keyCounter}`;

const span = (text: string, marks: string[] = []) => ({ _type: 'span', _key: key(), text, marks });

/** A Portable Text block. Pass strings, or spans built with `span`. */
export const block = (
	children: (string | ReturnType<typeof span>)[],
	style = 'normal',
	markDefs: PortableTextBlock['markDefs'] = [],
): PortableTextBlock => ({
	_type: 'block',
	_key: key(),
	style,
	markDefs,
	children: children.map((c) => (typeof c === 'string' ? span(c) : c)),
});

const listItem = (text: string, listItem: 'bullet' | 'number') => ({
	...block([text]),
	listItem,
	level: 1,
});

export const richText = {
	paragraph: [
		block([
			'Design systems are a product, not a project. They need an owner, a roadmap, and a feedback loop with the teams that use them.',
		]),
	],
	/** Every block style, mark and custom type `rich-text/Components.tsx` handles. */
	kitchenSink: [
		block(['Heading two'], 'h2'),
		block(
			[
				'Body copy with ',
				span('strong', ['strong']),
				', ',
				span('emphasis', ['em']),
				', ',
				span('inline code', ['code']),
				', an ',
				span('external link', ['ext']),
				' and a ',
				span('site path link', ['path']),
				'.',
			],
			'normal',
			[
				{ _type: 'link', _key: 'ext', href: 'https://www.figma.com' },
				{ _type: 'customInternalLink', _key: 'path', path: '/resume' },
			],
		),
		block(['Heading three'], 'h3'),
		listItem('Tokens before components', 'bullet'),
		listItem('Components before patterns', 'bullet'),
		listItem('Patterns before pages', 'bullet'),
		block(['Heading four'], 'h4'),
		listItem('Audit', 'number'),
		listItem('Consolidate', 'number'),
		listItem('Document', 'number'),
		block(['Good design is as little design as possible.'], 'blockquote'),
		{
			_type: 'codeBlock',
			_key: key(),
			language: 'tsx',
			description: 'A code block with a caption.',
			code: {
				code: "import { Button } from 'components/button';\n\n<Button>Get in touch</Button>;",
			},
		},
		{ ...images.jove, _key: key() },
		{
			_type: 'calloutBlock',
			_key: key(),
			headline: 'A callout inside rich text',
			content: [block(['Callouts hold their own rich text.'])],
		},
	],
};

export const portfolioProjects = [
	{
		title: 'Digital brand strategy for Web and Social with Snaps',
		client: 'Snaps',
		slug: { current: 'digital-brand-strategy-for-web-and-social-with-snaps' },
		featuredImage: images.snaps,
	},
	{
		title: 'Design system rebrand for Jove',
		client: 'Jove',
		slug: { current: 'design-system-rebrand-for-jove' },
		featuredImage: images.jove,
	},
	{
		title: 'Know what works and why with Creative Insights',
		client: 'Jove',
		slug: { current: 'know-what-works-and-why-with-creative-insights' },
		featuredImage: images.creativeInsights,
	},
];

export const headerLinks = [
	{ _key: 'home', link: '/', title: 'Home' },
	{ _key: 'about', link: '/about', title: 'About' },
	{ _key: 'portfolio', link: '/portfolio', title: 'Portfolio' },
	{ _key: 'music', link: '/music', title: 'Music' },
	{ _key: 'events', link: '/events', title: 'Events' },
	{ _key: 'speaking', link: '/speaking', title: 'Speaking' },
	{ _key: 'blog', link: '/blog', title: 'Blog' },
	{ _key: 'contact', link: '/contact', title: 'Contact' },
];

export const footerLinks = [
	{ _key: 'about', link: '/about', title: 'About' },
	{ _key: 'portfolio', link: '/portfolio', title: 'Portfolio' },
	{ _key: 'music', link: '/music', title: 'Music' },
	{ _key: 'resume', link: '/resume', title: 'Resumé' },
	{ _key: 'contact', link: '/contact', title: 'Contact' },
];

export const socialLinks = [
	{ _key: 'linkedin', link: 'https://www.linkedin.com/in/jory-tindall/', text: 'LinkedIn' },
	{ _key: 'instagram', link: 'https://www.instagram.com/jorytindall/', text: 'Instagram' },
	{ _key: 'github', link: 'https://www.github.com/jorytindall', text: 'GitHub' },
];

export const personalStats = {
	_id: 'personalStatsSettings',
	title: 'Lately',
	statSources: [
		{ _key: 'strava', _type: 'stravaStats' as const },
		{ _key: 'spotify', _type: 'spotifyStats' as const, timeRange: 'short_term' as const },
	],
};
