import Image from 'next/image';
import { getSanityImageUrl } from 'utils/getSanityImage';
import type { SanityImage } from 'types/sanity';
import styles from './Person.module.css';

export interface PersonProps {
	name: string;
	instrument?: string;
	image?: SanityImage;
}

/** A musician credit: photo, name and instrument. */
export const Person = ({ name, instrument, image }: PersonProps) => {
	const src = getSanityImageUrl(image);

	return (
		<div className={styles.wrapper}>
			{src && <Image src={src} alt={name} width={80} height={80} className={styles.image} />}
			<div className={styles.content}>
				<p className={styles.name}>{name}</p>
				{instrument && <p className={styles.instrument}>{instrument}</p>}
			</div>
		</div>
	);
};
