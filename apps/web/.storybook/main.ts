import type { StorybookConfig } from '@storybook/nextjs-vite';

// lib/sanity/config.ts calls createClient at import time, and every component that shows a
// Sanity image or file imports it through utils/. These are the public dataset settings (see
// AGENTS.md), so stories can turn asset references into cdn.sanity.io URLs; nothing in
// Storybook queries Sanity. The Next.js Vite plugin inlines NEXT_PUBLIC_* from process.env,
// so set them here. A real value in the environment wins.
process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ??= 'j9ccckrc';
process.env.NEXT_PUBLIC_SANITY_DATASET ??= 'production';
process.env.NEXT_PUBLIC_SANITY_API_VERSION ??= '2024-01-01';

const config: StorybookConfig = {
	framework: '@storybook/nextjs-vite',
	// Only *.stories files: src/content/ holds site MDX that is not documentation.
	stories: ['../src/**/*.stories.@(ts|tsx)'],
	addons: ['@storybook/addon-docs', '@storybook/addon-themes', '@storybook/addon-a11y'],
	// Fonts and images live in public/, referenced by absolute path from the CSS.
	staticDirs: ['../public'],
	// One level of groups, smallest to largest; A to Z inside each group. Stories keep their
	// file order within a component. The groups are listed in apps/web/AGENTS.md.
	storySorts: [
		{
			method: 'alphabetical',
			order: [
				'Foundations',
				'Components',
				'Layout',
				'Content blocks',
				'Sections',
				'Live data',
			],
		},
	],
	core: {
		disableTelemetry: true,
	},
};

export default config;
