import { getSanityImageUrl } from 'utils/getSanityImage';
import type { SanityImage } from 'types/sanity';
import type { BentoItemImage } from 'components/bento';

/**
 * A project card shows its gallery as a carousel when it has one, and falls back
 * to the featured image otherwise. Images whose asset can't resolve are dropped.
 */
export function bentoMedia(
	galleryImages: SanityImage[] | undefined,
	featuredImage: SanityImage | undefined,
): { images?: BentoItemImage[]; image?: BentoItemImage } {
	const toImage = (img: SanityImage | undefined): BentoItemImage | null => {
		const src = getSanityImageUrl(img);
		return src ? { src, alt: img?.alternativeText ?? '' } : null;
	};

	const images = (galleryImages ?? [])
		.map(toImage)
		.filter((img): img is BentoItemImage => img !== null);

	if (images.length > 0) {
		return { images };
	}

	return { image: toImage(featuredImage) ?? undefined };
}
