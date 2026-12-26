import Link from 'next/link';
import { Avatar } from './Avatar';
import styles from './AvatarLink.module.css';

export interface AvatarLinkProps {
	/** Photo size in pixels; the link adds a 1px ring on each side. */
	size?: number;
}

/** The avatar in a thin ring, linking home. Used in the header and footer. */
export const AvatarLink = ({ size = 60 }: AvatarLinkProps) => {
	return (
		<Link href="/" className={styles.link} style={{ width: size + 2, height: size + 2 }}>
			<div>
				<Avatar size={size} />
			</div>
		</Link>
	);
};
