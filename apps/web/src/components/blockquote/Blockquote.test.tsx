import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Blockquote } from './index';

describe('Blockquote', () => {
	it('quotes its children', () => {
		render(<Blockquote>Play the changes</Blockquote>);
		expect(screen.getByText(/Play the changes/).tagName).toBe('BLOCKQUOTE');
		expect(screen.getByText(/Play the changes/)).toHaveTextContent('"Play the changes"');
	});
});
