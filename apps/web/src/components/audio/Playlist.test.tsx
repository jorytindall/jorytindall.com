import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Playlist } from './playlist';
import { formatTime } from './playlist/ProgressBar';

const track = (title: string) => ({
	title,
	artist: 'Jory Tindall',
	file: { asset: { _ref: 'file-Tb9Ew8CXIwaY6R1kjMvI0uRR-mp3' } },
});

describe('formatTime', () => {
	it.each([
		[0, '00:00'],
		[Number.NaN, '00:00'],
		[5, '00:05'],
		[65.9, '01:05'],
		[600, '10:00'],
	])('formats %s as %s', (input, expected) => {
		expect(formatTime(input)).toBe(expected);
	});
});

describe('Playlist', () => {
	it('renders nothing without tracks', () => {
		const { container } = render(<Playlist tracks={[]} />);
		expect(container).toBeEmptyDOMElement();
	});

	it('shows only play and volume controls for one track', () => {
		const { container } = render(<Playlist tracks={[track('Solo')]} />);
		expect(screen.getByText('Solo')).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Play' })).toBeInTheDocument();
		expect(screen.queryByRole('button', { name: 'Next track' })).not.toBeInTheDocument();
		expect(screen.getByRole('slider', { name: 'Volume' })).toBeInTheDocument();
		expect(container.querySelector('audio')?.getAttribute('src')).toContain('cdn.sanity.io');
	});

	it('shows track navigation and the position for several tracks', () => {
		render(<Playlist tracks={[track('One'), track('Two')]} />);
		expect(screen.getByRole('button', { name: 'Next track' })).toBeInTheDocument();
		expect(screen.getByText(/1 \/ 2/)).toBeInTheDocument();
	});
});
