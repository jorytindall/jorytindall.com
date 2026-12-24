import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	resolve: {
		// Mirror tsconfig's `"*": ["./src/*"]`, so `components/button` resolves in tests
		// the way it does in the app.
		alias: [
			{
				find: /^(actions|components|content|email|lib|styles|test|types|utils)(\/.*)?$/,
				replacement: path.resolve(__dirname, 'src/$1$2'),
			},
		],
	},
	test: {
		// Playwright owns src/tests/e2e/*.spec.ts and must not be picked up by either project.
		projects: [
			{
				extends: true,
				test: {
					name: 'unit',
					include: ['src/**/*.test.{ts,tsx}', 'scripts/**/*.test.ts'],
					exclude: ['src/components/**'],
					environment: 'node',
				},
			},
			{
				// Component tests render into a DOM with Testing Library. CSS Modules
				// resolve to their class names, so tests can assert on variant classes.
				extends: true,
				test: {
					name: 'components',
					include: ['src/components/**/*.test.{ts,tsx}'],
					environment: 'jsdom',
					setupFiles: ['./vitest.setup.ts'],
					// Placeholder Sanity config: lets components build image and file URLs from
					// asset references. Nothing in a component test may hit the network.
					env: {
						NEXT_PUBLIC_SANITY_PROJECT_ID: 'test1234',
						NEXT_PUBLIC_SANITY_DATASET: 'test',
					},
					css: { modules: { classNameStrategy: 'non-scoped' } },
				},
			},
		],
	},
});
