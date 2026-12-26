import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const send = vi.hoisted(() => vi.fn());
vi.mock('resend', () => ({
	Resend: class {
		emails = { send };
	},
}));

const load = async () => ({
	...(await import('./reportError')),
	...(await import('./errors')),
});

beforeEach(() => {
	vi.resetModules();
	vi.stubEnv('RAILWAY_ENVIRONMENT_NAME', 'production');
	vi.stubEnv('E2E_TEST_MODE', '');
	vi.spyOn(console, 'error').mockImplementation(() => {});
	send.mockReset().mockResolvedValue({ data: {}, error: null });
});

afterEach(() => {
	vi.unstubAllEnvs();
	vi.restoreAllMocks();
});

describe('reportSpotifyError', () => {
	it('emails once a day when the credentials are rejected', async () => {
		const { reportSpotifyError, SpotifyAuthError } = await load();

		await reportSpotifyError('Failed:', new SpotifyAuthError(400, 'invalid_grant'));
		await reportSpotifyError('Failed:', new SpotifyAuthError(400, 'invalid_grant'));

		expect(send).toHaveBeenCalledOnce();
		expect(send.mock.calls[0][1]).toEqual({
			idempotencyKey: 'spotify-token-alert/invalid_grant',
		});
	});

	it('logs a repeated error only once', async () => {
		const { reportSpotifyError } = await load();
		const error = new Error('down');

		await reportSpotifyError('Failed:', error);
		await reportSpotifyError('Failed:', error);

		expect(console.error).toHaveBeenCalledOnce();
	});

	it('does not email about a temporary failure', async () => {
		const { reportSpotifyError, SpotifyAuthError } = await load();
		await reportSpotifyError('Failed:', new SpotifyAuthError(503));
		expect(send).not.toHaveBeenCalled();
	});

	it.each([
		['a PR environment', 'RAILWAY_ENVIRONMENT_NAME', 'jorytindall.com-pr-1'],
		['the e2e suite', 'E2E_TEST_MODE', 'true'],
	])('does not email from %s', async (_, name, value) => {
		vi.stubEnv(name, value);
		const { reportSpotifyError, SpotifyAuthError } = await load();
		await reportSpotifyError('Failed:', new SpotifyAuthError(400, 'invalid_grant'));
		expect(send).not.toHaveBeenCalled();
	});

	it('does not throw when the email fails', async () => {
		send.mockRejectedValue(new Error('no network'));
		const { reportSpotifyError, SpotifyAuthError } = await load();
		await expect(
			reportSpotifyError('Failed:', new SpotifyAuthError(400, 'invalid_grant')),
		).resolves.toBeUndefined();
	});
});
