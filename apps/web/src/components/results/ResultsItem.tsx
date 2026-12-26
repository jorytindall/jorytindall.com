import { Icon } from 'components/icon';
import { Headline, Paragraph } from 'components/typography';
import styles from './ResultsItem.module.css';

export interface ResultsItemProps {
	/** The figure, e.g. "42%". */
	metric?: string;
	/** Which way the metric moved. Leave out for no arrow. */
	direction?: 'up' | 'down';
	headline?: string;
	description?: string;
}

export const ResultsItem = ({ metric, direction, headline, description }: ResultsItemProps) => {
	return (
		<article className={styles.resultsItem}>
			{metric && (
				<span className={styles.percentage}>
					<Headline tag="p" size="h1" collapse>
						{metric}
					</Headline>
					{direction === 'up' && <Icon name="arrow-square-up" label="Increase" />}
					{direction === 'down' && <Icon name="arrow-square-down" label="Decrease" />}
				</span>
			)}
			{headline && (
				<Headline tag="h6" collapse>
					{headline}
				</Headline>
			)}
			{description && (
				<Paragraph variant="secondary" collapse>
					{description}
				</Paragraph>
			)}
		</article>
	);
};
