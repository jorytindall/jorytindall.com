import Image from 'next/image';
import Link from 'next/link';
import styles from './Avatar.module.css';

export interface AvatarProps {
	/** Image size in pixels; the link adds a 1px ring on each side. */
	size?: number;
}

/** Jory's avatar, linking home. */
export const Avatar = ({ size = 60 }: AvatarProps) => {
	return (
		<Link href="/" className={styles.avatar} style={{ width: size + 2, height: size + 2 }}>
			<div>
				<Image
					src="/avatar-logo.png"
					width={size}
					height={size}
					priority
					alt="Photo of Jory Tindall"
				/>
			</div>
		</Link>
	);
};
