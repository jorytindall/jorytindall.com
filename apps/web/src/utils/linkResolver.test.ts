import { describe, expect, it } from 'vitest';
import { internalHref } from './linkResolver';

describe('internalHref', () => {
	it('builds absolute paths for routable types', () => {
		expect(internalHref({ _type: 'page', slug: 'portfolio' })).toBe('/portfolio');
		expect(internalHref({ _type: 'post', slug: 'hello' })).toBe('/blog/hello');
		expect(internalHref({ _type: 'portfolioProject', slug: 'x' })).toBe('/portfolio/x');
		expect(internalHref({ _type: 'musicProject', slug: 'left-coast' })).toBe(
			'/music/left-coast',
		);
	});

	it('links the home page to the root', () => {
		expect(internalHref({ _type: 'homePage' })).toBe('/');
	});

	it('returns null when there is nothing to link to', () => {
		expect(internalHref(null)).toBeNull();
		expect(internalHref(undefined)).toBeNull();
		expect(internalHref({ _type: 'page', slug: null })).toBeNull();
		expect(internalHref({ _type: 'person', slug: 'someone' })).toBeNull();
	});
});
