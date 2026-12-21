import { BentoBox, BentoItem } from 'components/bento';
import { Headline, Paragraph } from 'components/typography';
import { Badge } from 'components/badge';
import { linkResolver } from 'utils/linkResolver';
import type { SanityImage } from 'types/sanity';
import { bentoMedia } from './bentoMedia';
import styles from './ProjectChapters.module.css';

export interface ProjectChapter {
	_id: string;
	title: string;
	slug: string;
	client?: string;
	overview?: string;
	featuredImage?: SanityImage;
	galleryImages?: SanityImage[];
}

export interface ProjectChaptersProps {
	chapters: ProjectChapter[];
	heading?: string;
}

export const ProjectChapters = ({
	chapters,
	heading = 'Case studies in this project',
}: ProjectChaptersProps) => {
	if (!chapters || chapters.length === 0) {
		return null;
	}

	return (
		<BentoBox isFullBleed={false}>
			<Headline tag="h2" size="h3" color="secondary" className={styles.heading} collapse>
				{heading}
			</Headline>
			{chapters.map((chapter) => {
				return (
					<BentoItem
						key={chapter._id}
						background="tertiary"
						size="medium"
						padding="large"
						gap="large"
						// Absolute path: a relative href would resolve against the current
						// /portfolio/[slug] route and produce /portfolio/portfolio/[slug].
						href={`/${linkResolver('portfolioProject', chapter.slug)}`}
						{...bentoMedia(chapter.galleryImages, chapter.featuredImage)}
						imagePosition="top"
						imageSizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
					>
						<Headline tag="h3" size="h4" color="secondary" collapse>
							{chapter.title}
						</Headline>
						{chapter.overview && <Paragraph collapse>{chapter.overview}</Paragraph>}
						{chapter.client && <Badge variant="inverse">{chapter.client}</Badge>}
					</BentoItem>
				);
			})}
		</BentoBox>
	);
};
