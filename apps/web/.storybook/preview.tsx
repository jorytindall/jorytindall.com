import type { Preview } from '@storybook/nextjs-vite';
import { withThemeByDataAttribute } from '@storybook/addon-themes';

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
