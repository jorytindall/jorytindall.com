import { Paragraph } from 'components/typography';
import styles from './Impact.module.css';

export interface ImpactItemProps {
	/** The figure, e.g. "63%". */
	value?: string;
	/** What the figure measures. */
	description?: string;
}

/** One figure in an Impact block. Renders inside its `<dl>`. */
export const ImpactItem = ({ value, description }: ImpactItemProps) => {
	return (
		<div className={styles.item}>
			{value && <dt className={styles.value}>{value}</dt>}
			{description && (
				<dd>
					<Paragraph variant="secondary" collapse>
						{description}
					</Paragraph>
				</dd>
			)}
		</div>
	);
};
