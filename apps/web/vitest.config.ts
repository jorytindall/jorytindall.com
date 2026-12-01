import path from 'node:path';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	resolve: {
		// Mirror tsconfig's `"*": ["./src/*"]`, so `components/button` resolves in tests
		// the way it does in the app.
		alias: [
			{
				find: /^(actions|components|content|email|lib|styles|types|utils)(\/.*)?$/,
				replacement: path.resolve(__dirname, 'src/$1$2'),
			},
		],
	},
	test: {
		// Unit tests only. Playwright owns src/tests/e2e/*.spec.ts and must not be picked up.
		include: ['src/**/*.test.{ts,tsx}'],
		environment: 'node',
	},
});
