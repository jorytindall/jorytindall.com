import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { getSanityFileUrl } from 'utils/getSanityFileUrl';
import { DownloadButton } from './DownloadButton';

// The real helper builds a Sanity client, which needs a project id from the environment.
vi.mock('utils/getSanityFileUrl', () => ({ getSanityFileUrl: vi.fn() }));

describe('DownloadButton', () => {
	it('renders a download link to the resolved asset URL', () => {
		vi.mocked(getSanityFileUrl).mockReturnValue({ url: 'https://cdn/file.pdf' } as never);
		render(<DownloadButton assetRef="file-abc-pdf">Press kit</DownloadButton>);
		const link = screen.getByRole('link', { name: 'Press kit' });
		expect(link).toHaveAttribute('href', 'https://cdn/file.pdf');
		expect(link).toHaveAttribute('download');
	});

	it('renders nothing when the reference does not resolve', () => {
		vi.mocked(getSanityFileUrl).mockReturnValue(null);
		const { container } = render(<DownloadButton assetRef="">Press kit</DownloadButton>);
		expect(container).toBeEmptyDOMElement();
	});

	it('renders nothing when the reference is malformed', () => {
		vi.mocked(getSanityFileUrl).mockImplementation(() => {
			throw new Error('Malformed file asset ID');
		});
		const { container } = render(<DownloadButton assetRef="nope">Press kit</DownloadButton>);
		expect(container).toBeEmptyDOMElement();
	});
});
