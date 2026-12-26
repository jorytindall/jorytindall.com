/**
 * Signs in to Spotify and prints a new SPOTIFY_REFRESH_TOKEN.
 *
 *   pnpm --filter web spotify:auth
 *
 * Spotify ends a refresh token six months after the sign-in that created it, however often it
 * is used, so this has to be run about twice a year. REDIRECT_URI must be listed on the app in
 * the Spotify dashboard, exactly as written here. Spotify does not accept `localhost`.
 */
import { randomBytes } from 'node:crypto';
import { createServer } from 'node:http';

const REDIRECT_URI = process.env.SPOTIFY_REDIRECT_URI ?? 'http://127.0.0.1:8888/callback';
const SCOPES = ['user-read-currently-playing', 'user-top-read', 'user-read-recently-played'];

// What the site reads, so a bad scope or account problem shows up here and not in production.
const CHECKS = {
	'Now playing': '/me/player/currently-playing',
	'Top artists': '/me/top/artists?limit=1',
	'Recently played': '/me/player/recently-played?limit=1',
};

function waitForCode(state: string): Promise<string> {
	const redirect = new URL(REDIRECT_URI);

	return new Promise((resolve, reject) => {
		const server = createServer((request, response) => {
			const url = new URL(request.url ?? '/', REDIRECT_URI);
			if (url.pathname !== redirect.pathname) {
				response.writeHead(404).end();
				return;
			}
			if (url.searchParams.get('state') !== state) {
				response.writeHead(400).end('This sign-in did not start from the script.');
				return;
			}

			const code = url.searchParams.get('code');
			response.end(
				code
					? 'Signed in. Go back to your terminal.'
					: 'Spotify did not approve the sign-in. Go back to your terminal.',
			);
			server.close();
			server.closeAllConnections();

			if (code) resolve(code);
			else reject(new Error(`Spotify returned: ${url.searchParams.get('error')}`));
		});

		server.on('error', reject);
		server.listen(Number(redirect.port), redirect.hostname);
	});
}

async function main() {
	const clientId = process.env.SPOTIFY_CLIENT_ID;
	const clientSecret = process.env.SPOTIFY_CLIENT_SECRET;

	if (!clientId || !clientSecret) {
		throw new Error('SPOTIFY_CLIENT_ID and SPOTIFY_CLIENT_SECRET must be set in Infisical.');
	}

	const state = randomBytes(16).toString('hex');
	const pendingCode = waitForCode(state);
	const authorizeUrl = `https://accounts.spotify.com/authorize?${new URLSearchParams({
		client_id: clientId,
		response_type: 'code',
		redirect_uri: REDIRECT_URI,
		scope: SCOPES.join(' '),
		state,
	})}`;

	console.log(`Redirect URI (must be listed on your Spotify app): ${REDIRECT_URI}\n`);
	console.log(`Open this and sign in with your own Spotify account:\n\n${authorizeUrl}\n`);

	const tokenResponse = await fetch('https://accounts.spotify.com/api/token', {
		method: 'POST',
		headers: {
			'Content-Type': 'application/x-www-form-urlencoded',
			Authorization: `Basic ${Buffer.from(`${clientId}:${clientSecret}`).toString('base64')}`,
		},
		body: new URLSearchParams({
			grant_type: 'authorization_code',
			code: await pendingCode,
			redirect_uri: REDIRECT_URI,
		}),
	});

	if (!tokenResponse.ok) {
		throw new Error(
			`Spotify refused the sign-in: ${tokenResponse.status} ${await tokenResponse.text()}`,
		);
	}

	const token = await tokenResponse.json();

	for (const [name, path] of Object.entries(CHECKS)) {
		const response = await fetch(`https://api.spotify.com/v1${path}`, {
			headers: { Authorization: `Bearer ${token.access_token}` },
		});
		console.log(`${response.ok ? '✓' : '✗'} ${name} (${response.status})`);
		if (!response.ok) console.log(`  ${await response.text()}`);
	}

	console.log('\nSave this in Railway (Web service, production) and Infisical:\n');
	console.log(`SPOTIFY_REFRESH_TOKEN=${token.refresh_token}`);
}

main().catch((error) => {
	console.error(error instanceof Error ? error.message : error);
	process.exit(1);
});
