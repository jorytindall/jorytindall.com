import Image from 'next/image';
import { Badge } from 'components/badge';
import { Headline } from 'components/typography';
import { getSanityImageUrl } from 'utils/getSanityImage';
import type { SanityImage } from 'types/sanity';
import s from './BlogTitle.module.css';

export interface BlogTitleProps {
	title: string;
	featuredImage?: SanityImage;
	categories?: { name: string }[];
}

export const BlogTitle = ({ featuredImage, title, categories }: BlogTitleProps) => {
	const src = getSanityImageUrl(featuredImage);

	return (
		<section className={s.wrapper}>
			{src && (
				<div className={s.imageWrapper}>
					<Image src={src} alt={featuredImage?.alternativeText ?? ''} fill />
				</div>
			)}
			{categories && categories.length > 0 && (
				<div className={s.categoryContainer}>
					{categories.map((category) => (
						<Badge key={category.name}>{category.name}</Badge>
					))}
				</div>
			)}
			<Headline tag="h1">{title}</Headline>
		</section>
	);
};
