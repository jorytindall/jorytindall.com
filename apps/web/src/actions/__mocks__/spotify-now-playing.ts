// Storybook mock, registered with sb.mock in .storybook/preview.tsx. Override per story
// with mocked(getNowPlaying).mockResolvedValue(...) in beforeEach.
import { fn } from 'storybook/test';
import type { NowPlayingData } from 'lib/spotify/types';

export const getNowPlaying = fn(async (): Promise<NowPlayingData> => ({
	isPlaying: true,
	trackName: 'Giant Steps',
	artistName: 'John Coltrane',
	albumImageUrl: null,
	spotifyUrl: 'https://open.spotify.com',
})).mockName('getNowPlaying');
