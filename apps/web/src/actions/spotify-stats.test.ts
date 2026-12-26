import { beforeEach, describe, expect, it, vi } from 'vitest';
import { getRecentlyPlayed, getTopArtists } from 'lib/spotify/client';
import { getSpotifyStats } from './spotify-stats';

vi.mock('next/cache', () => ({ unstable_cache: (fn: unknown) => fn }));
vi.mock('lib/spotify/reportError', () => ({ reportSpotifyError: vi.fn() }));
vi.mock('lib/spotify/client', async (importOriginal) => ({
	...(await importOriginal<typeof import('lib/spotify/client')>()),
	getTopArtists: vi.fn(),
	getRecentlyPlayed: vi.fn(),
}));

const artist = {
	id: '1',
	name: 'JPEGMAFIA',
	genres: ['experimental hip hop'],
	images: [],
	external_urls: { spotify: 'https://open.spotify.com/artist/1' },
};

beforeEach(() => {
	vi.mocked(getTopArtists).mockReset();
	vi.mocked(getRecentlyPlayed).mockReset().mockRejectedValue(new Error('403'));
});

describe('getSpotifyStats', () => {
	it('keeps top artists when recently played fails', async () => {
		vi.mocked(getTopArtists).mockResolvedValue([artist]);

		const stats = await getSpotifyStats();

		expect(stats.topArtists).toHaveLength(1);
		expect(stats.topGenres).toEqual(['experimental hip hop']);
		expect(stats.recentlyPlayed).toEqual([]);
		expect(stats.error).toBeUndefined();
	});

	it('reports an error when both requests fail', async () => {
		vi.mocked(getTopArtists).mockRejectedValue(new Error('403'));
		expect((await getSpotifyStats()).error).toBe('Failed to load stats');
	});
});
