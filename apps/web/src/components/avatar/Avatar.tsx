import Image from 'next/image';

export interface AvatarProps {
	/** Width and height in pixels. */
	size?: number;
}

/** Jory's round photo. */
export const Avatar = ({ size = 60 }: AvatarProps) => {
	return (
		<Image
			src="/avatar-logo.png"
			width={size}
			height={size}
			priority
			alt="Photo of Jory Tindall"
		/>
	);
};
