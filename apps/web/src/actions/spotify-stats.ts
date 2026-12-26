'use server';

import { unstable_cache } from 'next/cache';
import {
	extractGenresFromArtists,
	formatArtistForDisplay,
	formatTrackForDisplay,
	getRecentlyPlayed,
	getTopArtists,
} from 'lib/spotify/client';
import { reportSpotifyError } from 'lib/spotify/reportError';
import type { SpotifyDisplayStats, TimeRange } from 'lib/spotify/types';

const cacheOptions = {
	revalidate: 86400, // 24 hours
	tags: ['spotify'],
};

// Errors are thrown out of these and handled below, because unstable_cache stores whatever is
// returned: a caught error would hide the stats for a day after one failed request.
const getCachedTopArtists = unstable_cache(getTopArtists, ['spotify-top-artists'], cacheOptions);
const getCachedRecentlyPlayed = unstable_cache(
	getRecentlyPlayed,
	['spotify-recently-played'],
	cacheOptions,
);

export async function getSpotifyStats(
	timeRange: TimeRange = 'medium_term',
	artistLimit: number = 5,
	genreLimit: number = 5,
	recentLimit: number = 5,
): Promise<SpotifyDisplayStats> {
	const [artists, recentlyPlayed] = await Promise.allSettled([
		getCachedTopArtists(timeRange, artistLimit),
		getCachedRecentlyPlayed(recentLimit),
	]);

	if (artists.status === 'rejected') {
		await reportSpotifyError('Failed to fetch Spotify top artists:', artists.reason);
	}
	if (recentlyPlayed.status === 'rejected') {
		await reportSpotifyError('Failed to fetch Spotify recent tracks:', recentlyPlayed.reason);
	}

	const topArtists = artists.status === 'fulfilled' ? artists.value : [];
	const recentTracks = recentlyPlayed.status === 'fulfilled' ? recentlyPlayed.value.items : [];
	const allFailed = artists.status === 'rejected' && recentlyPlayed.status === 'rejected';

	return {
		topArtists: topArtists.map(formatArtistForDisplay),
		topGenres: extractGenresFromArtists(topArtists, genreLimit),
		recentlyPlayed: recentTracks.map(formatTrackForDisplay),
		...(allFailed && { error: 'Failed to load stats' }),
	};
}
