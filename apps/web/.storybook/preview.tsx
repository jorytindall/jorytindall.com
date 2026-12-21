import type { Preview } from '@storybook/nextjs-vite';
import { withThemeByDataAttribute } from '@storybook/addon-themes';
import { sb } from 'storybook/test';

// Server actions need secrets and a Next server. Swap each for the fixture-backed mock in
// src/actions/__mocks__/, so data components render without either. Stories override the
// result with mocked(fn).mockResolvedValue(...) in beforeEach.
sb.mock(import('../src/actions/spotify-now-playing.ts'));
sb.mock(import('../src/actions/spotify-stats.ts'));
sb.mock(import('../src/actions/strava-stats.ts'));
sb.mock(import('../src/actions/newsletter-subscription.ts'));

// The same stylesheet the site loads: tokens (light + dark), fonts, reset, globals.
import '../src/styles/main.css';

const preview: Preview = {
	parameters: {
		layout: 'padded',
		// The page background comes from the tokens via the theme toolbar, not this addon.
		backgrounds: { disable: true },
		controls: {
			matchers: {
				color: /(background|color)$/i,
				date: /Date$/i,
			},
		},
		nextjs: {
			// Components use App Router hooks (usePathname etc.), so mock that router.
			appDirectory: true,
		},
		a11y: {
			// Report violations in the panel without failing anything yet.
			test: 'todo',
		},
	},
	decorators: [
		// tokens-dark.css is scoped to :root[data-theme='dark'], which is what next-themes
		// sets on <html> in the real site. Mirror that here.
		withThemeByDataAttribute({
			themes: { light: 'light', dark: 'dark' },
			defaultTheme: 'light',
			attributeName: 'data-theme',
			parentSelector: 'html',
		}),
	],
	tags: ['autodocs'],
};

export default preview;
