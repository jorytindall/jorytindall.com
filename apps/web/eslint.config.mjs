import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import storybook from 'eslint-plugin-storybook';

const eslintConfig = defineConfig([
	...nextVitals,
	...storybook.configs['flat/recommended'],
	globalIgnores([
		'.next/**',
		'out/**',
		'build/**',
		'next-env.d.ts',
		'.turbo/**',
		// Generated Playwright artifacts — gitignored, but ESLint's flat config
		// does not read .gitignore, so they have to be listed here too.
		'playwright-report/**',
		'test-results/**',
		'blob-report/**',
		'playwright/.cache/**',
		'storybook-static/**',
	]),
	{
		// Figma Code Connect templates must default-export a plain object.
		files: ['**/*.figma.ts'],
		rules: { 'import/no-anonymous-default-export': 'off' },
	},
]);

export default eslintConfig;
