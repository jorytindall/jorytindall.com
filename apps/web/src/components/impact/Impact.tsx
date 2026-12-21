import { Headline, Paragraph } from 'components/typography';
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
						<div key={item._key} className={styles.item}>
							{item.value && <dt className={styles.value}>{item.value}</dt>}
							{item.description && (
								<dd>
									<Paragraph variant="secondary" collapse>
										{item.description}
									</Paragraph>
								</dd>
							)}
						</div>
					))}
				</dl>
			)}
		</section>
	);
};
