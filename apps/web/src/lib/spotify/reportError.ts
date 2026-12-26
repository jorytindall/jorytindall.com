import { Resend } from 'resend';
import SpotifyTokenAlert from 'email/SpotifyTokenAlert';
import { SpotifyAuthError } from './errors';

const ALERT_INTERVAL_MS = 24 * 60 * 60 * 1000;

const reported = new WeakSet<object>();
let lastAlertAt = 0;

/**
 * Logs a Spotify failure, and emails when the credentials were rejected. The site hides a
 * failed Spotify widget, so without the email a dead token goes unnoticed.
 *
 * The client rethrows the same error object while it waits to retry, so each failed attempt
 * is logged once rather than on every poll.
 */
export async function reportSpotifyError(message: string, error: unknown): Promise<void> {
	if (error instanceof Error) {
		if (reported.has(error)) return;
		reported.add(error);
	}

	console.error(message, error);

	if (error instanceof SpotifyAuthError && error.isCredentialRejected) {
		await sendTokenAlert(error);
	}
}

async function sendTokenAlert(error: SpotifyAuthError): Promise<void> {
	// Only the live site alerts: not local dev, the e2e suite, or PR environments.
	if (process.env.RAILWAY_ENVIRONMENT_NAME !== 'production') return;
	if (process.env.E2E_TEST_MODE === 'true') return;
	if (Date.now() - lastAlertAt < ALERT_INTERVAL_MS) return;
	lastAlertAt = Date.now();

	try {
		// Constructed here because `new Resend()` throws when RESEND_API_KEY is unset.
		const resend = new Resend(process.env.RESEND_API_KEY);
		const reason = error.code ?? String(error.status);

		const { error: sendError } = await resend.emails.send(
			{
				from: 'Website alerts <hello@mail.jorytindall.com>',
				to: ['me@jorytindall.com'],
				subject: 'Spotify is disconnected from your website',
				react: SpotifyTokenAlert({ reason }),
			},
			// Resend drops repeats of a key for 24 hours, which covers restarts and replicas.
			{ idempotencyKey: `spotify-token-alert/${reason}` },
		);

		if (sendError) {
			console.error('Failed to send Spotify token alert:', sendError);
		}
	} catch (sendError) {
		console.error('Failed to send Spotify token alert:', sendError);
	}
}
