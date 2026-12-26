import { Headline } from 'components/typography';
import { ImpactItem } from './ImpactItem';
import styles from './Impact.module.css';

export interface ImpactProps {
	input: {
		title?: string;
		impacts?: {
			_key: string;
			value?: string;
			description?: string;
		}[];
	};
}

export const Impact = ({ input }: ImpactProps) => {
	const { title, impacts } = input;
	const items = (impacts ?? []).filter((item) => item.value || item.description);

	if (!title && items.length === 0) {
		return null;
	}

	return (
		<section className={styles.impact}>
			{title && (
				<Headline tag="h5" collapse>
					{title}
				</Headline>
			)}
			{items.length > 0 && (
				<dl className={styles.list}>
					{items.map((item) => (
						<ImpactItem
							key={item._key}
							value={item.value}
							description={item.description}
						/>
					))}
				</dl>
			)}
		</section>
	);
};
