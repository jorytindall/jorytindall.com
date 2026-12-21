import { BentoBox, BentoItem } from 'components/bento';
import { Headline } from 'components/typography';
import { Badge } from 'components/badge';
import { linkResolver } from 'utils/linkResolver';
import type { SanityImage } from 'types/sanity';
import { bentoMedia } from './bentoMedia';
import styles from './PortfolioList.module.css';

export interface PortfolioListProject {
	title: string;
	slug: { current: string };
	client?: string;
	featuredImage?: SanityImage;
	galleryImages?: SanityImage[];
}

export interface PortfolioListProps {
	/** The `portfolioList` module. */
	input: {
		items?: { _key?: string; item: PortfolioListProject | null }[];
	};
}

export const PortfolioList = ({ input }: PortfolioListProps) => {
	// A reference to an unpublished or deleted project resolves to null.
	const projects = (input.items ?? [])
		.map(({ item }) => item)
		.filter((item): item is PortfolioListProject => Boolean(item?.slug?.current));

	return (
		<BentoBox className={styles.wrapper} isFullBleed={false}>
			{projects.map((project) => (
				<BentoItem
					key={project.slug.current}
					background="tertiary"
					size="medium"
					padding="large"
					gap="large"
					href={`/${linkResolver('portfolioProject', project.slug.current)}`}
					{...bentoMedia(project.galleryImages, project.featuredImage)}
					imagePosition="top"
					imageSizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
				>
					<Headline tag="h2" size="h4" color="secondary" collapse>
						{project.title}
					</Headline>
					{project.client && <Badge variant="inverse">{project.client}</Badge>}
				</BentoItem>
			))}
		</BentoBox>
	);
};
