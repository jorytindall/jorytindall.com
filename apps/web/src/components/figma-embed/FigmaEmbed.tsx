import { Headline, Paragraph } from 'components/typography';
import { getFigmaEmbedUrl } from 'utils/getFigmaEmbedUrl';
import styles from './FigmaEmbed.module.css';

export interface FigmaEmbedProps {
	input: {
		title?: string;
		description?: string;
		figmaUrl?: string;
	};
}

export const FigmaEmbed = ({ input }: FigmaEmbedProps) => {
	const { title, description, figmaUrl } = input;
	const src = getFigmaEmbedUrl(figmaUrl);

	if (!src) {
		return null;
	}

	return (
		<figure className={styles.wrapper}>
			<div className={styles.frame}>
				<iframe src={src} title={title ?? 'Figma embed'} loading="lazy" allowFullScreen />
			</div>
			{(title || description) && (
				<figcaption className={styles.caption}>
					{title && (
						<Headline tag="h6" collapse>
							{title}
						</Headline>
					)}
					{description && (
						<Paragraph variant="secondary" collapse>
							{description}
						</Paragraph>
					)}
				</figcaption>
			)}
		</figure>
	);
};
