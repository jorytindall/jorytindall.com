import { getSanityFileUrl } from 'utils/getSanityFileUrl';
import { Button, type ButtonProps } from './Button';

export interface DownloadButtonProps extends Omit<ButtonProps, 'href' | 'isDownload'> {
	/** A Sanity file asset reference, e.g. `file-abc123-pdf`. */
	assetRef: string;
}

/** A Button that downloads a Sanity file asset. Renders nothing if the reference can't resolve. */
export const DownloadButton = ({ assetRef, ...props }: DownloadButtonProps) => {
	let url: string | undefined;
	try {
		url = getSanityFileUrl(assetRef)?.url;
	} catch {
		// getFileAsset throws on a malformed reference.
		url = undefined;
	}

	if (!url) {
		return null;
	}

	return <Button {...props} href={url} isDownload />;
};
