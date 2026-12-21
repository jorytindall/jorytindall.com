'use client';

import LiteYouTubeEmbed from 'react-lite-youtube-embed';
import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';
import { Paragraph } from 'components/typography';
import styles from './Video.module.css';

export interface VideoProps {
	/** Only YouTube is supported; anything else shows a notice. */
	source?: 'youTube' | 'mux';
	youTubeId?: string;
	/** Used as the embed's accessible title. */
	title?: string;
}

export const Video = ({ source, youTubeId, title }: VideoProps) => {
	return (
		<article className={styles.wrapper}>
			{source === 'youTube' && youTubeId ? (
				<LiteYouTubeEmbed id={youTubeId} title={title ?? 'YouTube video'} />
			) : (
				<Paragraph variant="secondary">Unsupported video source.</Paragraph>
			)}
		</article>
	);
};
