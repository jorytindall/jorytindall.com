import { sanityClient } from 'lib/sanity/config';
import { GET_ALL_MUSIC_PROJECTS } from 'lib/queries';
import { PageTitle } from 'components/page-title';
import { linkResolver } from 'utils/linkResolver';
import { getSanityImageUrl } from 'utils/getSanityImage';
import { BentoBox, BentoItem } from 'components/bento';
import { Headline, Paragraph } from 'components/typography';
import styles from './Music.module.css';

import type { Metadata } from 'next';

// Revalidate the page every 5 minutes
export const revalidate = 300;

export const metadata: Metadata = {
	title: 'Music',
	description: 'Music projects, ensembles, and current working groups.',
};

export default async function MusicPage() {
	const musicProjects = await sanityClient.fetch(GET_ALL_MUSIC_PROJECTS);

	const musicItems = musicProjects.map((musicProject) => {
		const { title, slug, description } = musicProject;
		const image = getSanityImageUrl(musicProject.image);
		const link = linkResolver('musicProject', slug);

		return (
			<BentoItem
				key={title}
				background="tertiary"
				size="medium"
				padding="large"
				gap="none"
				href={`/${link}`}
				image={
					image
						? { src: image, alt: musicProject.image?.alternativeText ?? '' }
						: undefined
				}
				imagePosition="top"
				imageSizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
			>
				<Headline tag="h2" size="h4" color="secondary" collapse>
					{musicProject.title}
				</Headline>
				<Paragraph>{description}</Paragraph>
			</BentoItem>
		);
	});

	return (
		<>
			<PageTitle title="🎵 Music" megaTitle="Music projects" />
			<BentoBox className={styles.wrapper} isFullBleed={false}>
				{musicItems}
			</BentoBox>
		</>
	);
}
