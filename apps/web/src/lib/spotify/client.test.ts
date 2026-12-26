import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const json = (body: unknown, status = 200) => Response.json(body, { status });
const token = (extra = {}) => json({ access_token: 'access', expires_in: 3600, ...extra });

const fetchMock = vi.fn<typeof fetch>();

// The client keeps its token state at module scope, so each test loads a fresh copy.
const loadClient = () => import('./client');

beforeEach(() => {
	vi.resetModules();
	vi.useFakeTimers();
	vi.stubGlobal('fetch', fetchMock);
	vi.stubEnv('SPOTIFY_CLIENT_ID', 'id');
	vi.stubEnv('SPOTIFY_CLIENT_SECRET', 'secret');
	vi.stubEnv('SPOTIFY_REFRESH_TOKEN', 'refresh');
	fetchMock.mockReset();
});

afterEach(() => {
	vi.useRealTimers();
	vi.unstubAllGlobals();
	vi.unstubAllEnvs();
	vi.restoreAllMocks();
});

describe('Spotify access token', () => {
	it('names the reason Spotify gave for refusing', async () => {
		fetchMock.mockResolvedValue(
			json({ error: 'invalid_grant', error_description: 'Refresh token expired' }, 400),
		);
		const { getTopArtists } = await loadClient();

		await expect(getTopArtists()).rejects.toMatchObject({
			message: 'Failed to refresh Spotify token: 400 (invalid_grant: Refresh token expired)',
			isCredentialRejected: true,
		});
	});

	it('waits 15 minutes before retrying a rejected credential', async () => {
		fetchMock.mockImplementation(async () => json({ error: 'invalid_grant' }, 400));
		const { getTopArtists } = await loadClient();

		await expect(getTopArtists()).rejects.toThrow('invalid_grant');
		vi.advanceTimersByTime(14 * 60 * 1000);
		await expect(getTopArtists()).rejects.toThrow('invalid_grant');
		expect(fetchMock).toHaveBeenCalledTimes(1);

		vi.advanceTimersByTime(2 * 60 * 1000);
		await expect(getTopArtists()).rejects.toThrow('invalid_grant');
		expect(fetchMock).toHaveBeenCalledTimes(2);
	});

	it('recovers from a temporary failure after 30 seconds', async () => {
		fetchMock
			.mockResolvedValueOnce(new Response('Bad gateway', { status: 502 }))
			.mockResolvedValueOnce(token())
			.mockResolvedValueOnce(json({ items: [] }));
		const { getTopArtists } = await loadClient();

		await expect(getTopArtists()).rejects.toMatchObject({ isCredentialRejected: false });
		vi.advanceTimersByTime(31 * 1000);
		await expect(getTopArtists()).resolves.toEqual([]);
	});

	it('warns when Spotify replaces the refresh token', async () => {
		const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
		fetchMock
			.mockResolvedValueOnce(token({ refresh_token: 'different' }))
			.mockResolvedValueOnce(json({ items: [] }));
		const { getTopArtists } = await loadClient();

		await getTopArtists();
		expect(warn).toHaveBeenCalledOnce();
		expect(warn.mock.calls[0][0]).not.toContain('different');
	});
});
