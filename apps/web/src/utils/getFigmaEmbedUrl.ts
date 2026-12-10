/*
 * Turn a Figma share URL into an iframe `src`.
 *
 * Figma's embed format swaps the `www.` host for `embed.` and keeps the path
 * (`/design/:key`, `/proto/:key`, `/board/:key`, `/slides/:key`), plus a required
 * `embed-host` parameter naming the site. https://developers.figma.com/docs/embeds/
 *
 * Returns null for anything that is not a figma.com URL, so a typo in the Studio
 * never ends up as an iframe pointing somewhere else.
 */
const EMBED_HOST = 'jorytindall';

export function getFigmaEmbedUrl(shareUrl?: string | null): string | null {
	if (!shareUrl) return null;

	let url: URL;
	try {
		url = new URL(shareUrl.trim());
	} catch {
		return null;
	}

	const host = url.hostname.toLowerCase();
	if (url.protocol !== 'https:' || !(host === 'figma.com' || host.endsWith('.figma.com'))) {
		return null;
	}

	// Already an embed URL: keep it, but make sure it names this site.
	if (host === 'embed.figma.com') {
		url.searchParams.set('embed-host', EMBED_HOST);
		return url.toString();
	}

	url.hostname = 'embed.figma.com';
	url.searchParams.set('embed-host', EMBED_HOST);
	return url.toString();
}
