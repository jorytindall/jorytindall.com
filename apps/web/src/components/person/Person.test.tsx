import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { image } from 'test/fixtures';
import { Person } from './index';

describe('Person', () => {
	it('renders photo, name and instrument', () => {
		render(<Person name="Ada" instrument="Tenor sax" image={image()} />);
		expect(screen.getByAltText('Ada')).toBeInTheDocument();
		expect(screen.getByText('Tenor sax')).toBeInTheDocument();
	});

	it('renders without a photo or instrument', () => {
		render(<Person name="Ada" />);
		expect(screen.queryByRole('img')).not.toBeInTheDocument();
		expect(screen.getByText('Ada')).toBeInTheDocument();
	});
});
