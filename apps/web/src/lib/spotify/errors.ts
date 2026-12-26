/** Spotify's token endpoint refused to issue an access token. */
export class SpotifyAuthError extends Error {
	readonly status: number;
	readonly code?: string;

	constructor(status: number, code?: string, description?: string) {
		const detail = [code, description].filter(Boolean).join(': ');
		super(`Failed to refresh Spotify token: ${status}${detail ? ` (${detail})` : ''}`);
		this.name = 'SpotifyAuthError';
		this.status = status;
		this.code = code;
	}

	/** True when retrying cannot help, because the credentials themselves were refused. */
	get isCredentialRejected(): boolean {
		return (
			this.status === 401 || this.code === 'invalid_grant' || this.code === 'invalid_client'
		);
	}
}
