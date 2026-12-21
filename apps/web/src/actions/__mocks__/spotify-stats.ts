// Storybook mock, registered with sb.mock in .storybook/preview.tsx.
import { fn } from 'storybook/test';
import type { SpotifyDisplayStats } from 'lib/spotify/types';

export const spotifyStatsFixture: SpotifyDisplayStats = {
	topArtists: [
		{ name: 'John Coltrane', imageUrl: null, spotifyUrl: 'https://open.spotify.com' },
		{ name: 'Snarky Puppy', imageUrl: null, spotifyUrl: 'https://open.spotify.com' },
		{ name: 'Kendrick Lamar', imageUrl: null, spotifyUrl: 'https://open.spotify.com' },
	],
	topGenres: ['jazz', 'jazz fusion', 'hip hop', 'neo soul'],
	recentlyPlayed: [
		{
			name: 'Giant Steps',
			artistName: 'John Coltrane',
			albumImageUrl: null,
			spotifyUrl: 'https://open.spotify.com',
		},
		{
			name: 'Lingus',
			artistName: 'Snarky Puppy',
			albumImageUrl: null,
			spotifyUrl: 'https://open.spotify.com',
		},
	],
};

export const getSpotifyStats = fn(
	async (..._args: unknown[]): Promise<SpotifyDisplayStats> => spotifyStatsFixture,
).mockName('getSpotifyStats');
