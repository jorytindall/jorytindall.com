import Image from 'next/image';
import { Paragraph } from 'components/typography';
import { getSanityImageUrl } from 'utils/getSanityImage';
import type { SanityImage } from 'types/sanity';
import { Expand } from './Expand';
import s from './GalleryItem.module.css';

export interface GalleryItemProps {
	/** Alt text and caption come from the image's `alternativeText` and `caption`. */
	image: SanityImage;
}

export const GalleryItem = ({ image }: GalleryItemProps) => {
	const src = getSanityImageUrl(image);

	if (!src) {
		return null;
	}

	return (
		<a href={src} className={s.wrapper}>
			<Expand className={s.expandIcon} />
			<div className={s.imageWrapper}>
				<Image
					src={src}
					fill
					alt={image.alternativeText ?? ''}
					className={s.image}
					sizes="(max-width: 768px) 40vw"
				/>
			</div>
			{image.caption && (
				<Paragraph variant="secondary" collapse>
					{image.caption}
				</Paragraph>
			)}
		</a>
	);
};
