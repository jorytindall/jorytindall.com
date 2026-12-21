import type { SanityImage } from 'types/sanity';

/** A Sanity image whose asset reference resolves to a CDN URL under the test project. */
export const image = (alternativeText = 'Alt text', extra: Partial<SanityImage> = {}) =>
	({
		_type: 'image',
		asset: { _ref: 'image-Tb9Ew8CXIwaY6R1kjMvI0uRR-800x600-jpg', _type: 'reference' },
		alternativeText,
		...extra,
	}) satisfies SanityImage;
