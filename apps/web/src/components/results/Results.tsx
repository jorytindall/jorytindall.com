import { Headline } from 'components/typography';
import { ResultsItem } from './ResultsItem';
import styles from './Results.module.css';

export interface ResultItemData {
	_key: string;
	metric?: string;
	percentageDirection?: 'up' | 'down';
	headline?: string;
	description?: string;
}

export interface ResultsProps {
	input: {
		title?: string;
		description?: string;
		resultItems?: ResultItemData[];
	};
}

/** The `results` module: headline metrics, each with an optional up or down arrow. */
export const Results = ({ input }: ResultsProps) => {
	const { description, resultItems } = input;

	return (
		<section className={styles.results}>
			{description && <Headline tag="h5">{description}</Headline>}
			{resultItems && resultItems.length > 0 && (
				<div>
					{resultItems.map((item) => (
						<ResultsItem
							key={item._key}
							metric={item.metric}
							direction={item.percentageDirection}
							headline={item.headline}
							description={item.description}
						/>
					))}
				</div>
			)}
		</section>
	);
};
