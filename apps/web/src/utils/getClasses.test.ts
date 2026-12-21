import { describe, expect, it } from 'vitest';
import { getClasses } from './getClasses';

describe('getClasses', () => {
	it('joins class names with a space', () => {
		expect(getClasses(['a', 'b'])).toBe('a b');
	});

	it('drops every falsy value, not only null', () => {
		expect(getClasses(['a', null, undefined, false, '', 'b'])).toBe('a b');
	});

	it('flattens nested arrays', () => {
		expect(getClasses(['a', ['b', [null, 'c']]])).toBe('a b c');
	});
});
