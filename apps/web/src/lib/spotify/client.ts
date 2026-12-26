import { SpotifyAuthError } from './errors';
import type {
	SpotifyTokenErrorResponse,
	SpotifyTokenResponse,
	SpotifyTopArtistsResponse,
	SpotifyRecentlyPlayedResponse,
	SpotifyCurrentlyPlayingResponse,
	SpotifyArtist,
	NowPlayingData,
	DisplayArtist,
	DisplayTrack,
	TimeRange,
} from './types';

const SPOTIFY_API_BASE = 'https://api.spotify.com/v1';
const SPOTIFY_TOKEN_URL = 'https://accounts.spotify.com/api/token';

// How long to wait before asking for a token again after a failure. A rejected credential
// stays rejected until someone replaces it, and replacing it redeploys the site, which clears
// this along with the rest of the module state.
const REJECTED_COOLDOWN_MS = 15 * 60 * 1000;
const TRANSIENT_COOLDOWN_MS = 30 * 1000;

let cachedAccessToken: string | null = null;
let tokenExpiresAt: number = 0;
let tokenFailure: { error: unknown; retryAt: number } | null = null;

async function refreshAccessToken(): Promise<string> {
	const clientId = process.env.SPOTIFY_CLIENT_ID;
	const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;
	const refreshToken = process.env.SPOTIFY_REFRESH_TOKEN;

	if (!clientId || !clientSecret || !refreshToken) {
		throw new Error('Missing Spotify environment variables');
	}

	const basicAuth = Buffer.from(`${clientId}:${clientSecret}`).toString('base64');

	const response = await fetch(SPOTIFY_TOKEN_URL, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/x-www-form-urlencoded',
			Authorization: `Basic ${basicAuth}`,
		},
		body: new URLSearchParams({
			grant_type: 'refresh_token',
			refresh_token: refreshToken,
		}),
	});

	if (!response.ok) {
		const body: SpotifyTokenErrorResponse = await response.json().catch(() => ({}));
		throw new SpotifyAuthError(response.status, body.error, body.error_description);
	}

	const data: SpotifyTokenResponse = await response.json();

	if (data.refresh_token && data.refresh_token !== refreshToken) {
		console.warn(
			'Spotify issued a new refresh token. SPOTIFY_REFRESH_TOKEN may stop working; run `pnpm --filter web spotify:auth` to replace it.',
		);
	}

	cachedAccessToken = data.access_token;
	// expires_in is in seconds, convert to timestamp with 60-second buffer
	tokenExpiresAt = Math.floor(Date.now() / 1000) + data.expires_in - 60;

	return data.access_token;
}

async function getAccessToken(): Promise<string> {
	const now = Math.floor(Date.now() / 1000);

	if (cachedAccessToken && tokenExpiresAt > now) {
		return cachedAccessToken;
	}

	if (tokenFailure && tokenFailure.retryAt > Date.now()) {
		throw tokenFailure.error;
	}

	try {
		const accessToken = await refreshAccessToken();
		tokenFailure = null;
		return accessToken;
	} catch (error) {
		const isRejected = error instanceof SpotifyAuthError && error.isCredentialRejected;
		tokenFailure = {
			error,
			retryAt: Date.now() + (isRejected ? REJECTED_COOLDOWN_MS : TRANSIENT_COOLDOWN_MS),
		};
		throw error;
	}
}

export async function getTopArtists(
	timeRange: TimeRange = 'medium_term',
	limit: number = 10,
): Promise<SpotifyArtist[]> {
	const accessToken = await getAccessToken();

	const response = await fetch(
		`${SPOTIFY_API_BASE}/me/top/artists?time_range=${timeRange}&limit=${limit}`,
		{
			headers: {
				Authorization: `Bearer ${accessToken}`,
			},
		},
	);

	if (!response.ok) {
		throw new Error(`Failed to fetch top artists: ${response.status}`);
	}

	const data: SpotifyTopArtistsResponse = await response.json();
	return data.items;
}

export async function getRecentlyPlayed(
	limit: number = 10,
): Promise<SpotifyRecentlyPlayedResponse> {
	const accessToken = await getAccessToken();

	const response = await fetch(`${SPOTIFY_API_BASE}/me/player/recently-played?limit=${limit}`, {
		headers: {
			Authorization: `Bearer ${accessToken}`,
		},
	});

	if (!response.ok) {
		throw new Error(`Failed to fetch recently played: ${response.status}`);
	}

	return response.json();
}

export async function getCurrentlyPlaying(): Promise<SpotifyCurrentlyPlayingResponse | null> {
	const accessToken = await getAccessToken();

	const response = await fetch(`${SPOTIFY_API_BASE}/me/player/currently-playing`, {
		headers: {
			Authorization: `Bearer ${accessToken}`,
		},
	});

	// 204 means no content (nothing playing)
	if (response.status === 204) {
		return null;
	}

	if (!response.ok) {
		throw new Error(`Failed to fetch currently playing: ${response.status}`);
	}

	return response.json();
}

export function extractGenresFromArtists(artists: SpotifyArtist[], limit: number = 10): string[] {
	const genreCount = new Map<string, number>();

	for (const artist of artists) {
		for (const genre of artist.genres ?? []) {
			genreCount.set(genre, (genreCount.get(genre) || 0) + 1);
		}
	}

	return Array.from(genreCount.entries())
		.sort((a, b) => b[1] - a[1])
		.slice(0, limit)
		.map(([genre]) => genre);
}

export function formatArtistForDisplay(artist: SpotifyArtist): DisplayArtist {
	return {
		name: artist.name,
		imageUrl: artist.images[0]?.url || null,
		spotifyUrl: artist.external_urls.spotify,
	};
}

export function formatTrackForDisplay(
	track: SpotifyRecentlyPlayedResponse['items'][0],
): DisplayTrack {
	return {
		name: track.track.name,
		artistName: track.track.artists.map((a) => a.name).join(', '),
		albumImageUrl: track.track.album.images[0]?.url || null,
		spotifyUrl: track.track.external_urls.spotify,
		playedAt: track.played_at,
	};
}

export function formatNowPlaying(data: SpotifyCurrentlyPlayingResponse | null): NowPlayingData {
	if (!data || !data.is_playing || data.currently_playing_type !== 'track' || !data.item) {
		return {
			isPlaying: false,
			trackName: null,
			artistName: null,
			albumImageUrl: null,
			spotifyUrl: null,
		};
	}

	return {
		isPlaying: true,
		trackName: data.item.name,
		artistName: data.item.artists.map((a) => a.name).join(', '),
		albumImageUrl: data.item.album.images[0]?.url || null,
		spotifyUrl: data.item.external_urls.spotify,
	};
}
