import type { StorybookConfig } from '@storybook/nextjs-vite';

const config: StorybookConfig = {
	framework: '@storybook/nextjs-vite',
	// Only *.stories files: src/content/ holds site MDX that is not documentation.
	stories: ['../src/**/*.stories.@(ts|tsx)'],
	addons: ['@storybook/addon-docs', '@storybook/addon-themes', '@storybook/addon-a11y'],
	// Fonts and images live in public/, referenced by absolute path from the CSS.
	staticDirs: ['../public'],
	core: {
		disableTelemetry: true,
	},
};

export default config;
