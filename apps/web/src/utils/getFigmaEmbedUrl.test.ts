import { describe, expect, it } from 'vitest';
import { getFigmaEmbedUrl } from './getFigmaEmbedUrl';

describe('getFigmaEmbedUrl', () => {
	it('swaps the host for embed.figma.com and adds embed-host', () => {
		expect(
			getFigmaEmbedUrl('https://www.figma.com/design/abc123/My-File?node-id=1-2&t=xyz'),
		).toBe(
			'https://embed.figma.com/design/abc123/My-File?node-id=1-2&t=xyz&embed-host=jorytindall',
		);
	});

	it('handles prototypes and a bare figma.com host', () => {
		expect(getFigmaEmbedUrl('https://figma.com/proto/abc123/Flow')).toBe(
			'https://embed.figma.com/proto/abc123/Flow?embed-host=jorytindall',
		);
	});

	it('keeps an embed URL and sets embed-host', () => {
		expect(getFigmaEmbedUrl('https://embed.figma.com/board/abc?embed-host=share')).toBe(
			'https://embed.figma.com/board/abc?embed-host=jorytindall',
		);
	});

	it('rejects anything that is not https figma.com', () => {
		expect(getFigmaEmbedUrl(undefined)).toBeNull();
		expect(getFigmaEmbedUrl('not a url')).toBeNull();
		expect(getFigmaEmbedUrl('http://www.figma.com/design/abc')).toBeNull();
		expect(getFigmaEmbedUrl('https://figma.com.evil.example/design/abc')).toBeNull();
		expect(getFigmaEmbedUrl('https://notfigma.com/design/abc')).toBeNull();
	});
});
