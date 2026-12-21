import type { SanityImage } from 'types/sanity';
import { FeatureItem } from './FeatureItem';
import styles from './Features.module.css';

export interface FeatureItemData {
	_key: string;
	title?: string;
	description?: string;
	image?: SanityImage;
}

export interface FeaturesProps {
	input: {
		_key?: string;
		title?: string;
		columns?: number;
		featureItems?: FeatureItemData[];
	};
}

/** The `features` module: a grid of image, title and description items. */
export const Features = ({ input }: FeaturesProps) => {
	const items = input.featureItems ?? [];

	if (items.length === 0) {
		return null;
	}

	return (
		<section className={styles.wrapper}>
			{items.map((item) => (
				<FeatureItem
					key={item._key}
					image={item.image}
					title={item.title}
					description={item.description}
				/>
			))}
		</section>
	);
};
