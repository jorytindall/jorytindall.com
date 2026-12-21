'use client';

import LightGallery from 'lightgallery/react';
import 'lightgallery/css/lightgallery.css';
import 'lightgallery/css/lg-zoom.css';
import 'lightgallery/css/lg-thumbnail.css';
import lgThumbnail from 'lightgallery/plugins/thumbnail';
import lgZoom from 'lightgallery/plugins/zoom';
import { getClasses } from 'utils/getClasses';
import type { SanityImage } from 'types/sanity';
import { GalleryItem } from './GalleryItem';
import styles from './Gallery.module.css';

export type GalleryColumns = '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8';

export interface GalleryProps {
	input: {
		_key?: string;
		images?: (SanityImage & { _key: string })[];
		columns?: GalleryColumns;
	};
}

const columnClass: Record<GalleryColumns, string> = {
	'1': styles.columns1,
	'2': styles.columns2,
	'3': styles.columns3,
	'4': styles.columns4,
	'5': styles.columns5,
	'6': styles.columns6,
	'7': styles.columns7,
	'8': styles.columns8,
};

/** The `gallery` module: a grid of images that open in a lightbox. */
export const Gallery = ({ input }: GalleryProps) => {
	const { _key, images = [], columns } = input;
	const classes = getClasses([styles.wrapper, columns && columnClass[columns]]);

	return (
		<LightGallery
			speed={500}
			elementClassNames={classes}
			plugins={[lgThumbnail, lgZoom]}
			key={_key}
		>
			{images.map((image) => (
				<GalleryItem key={image._key} image={image} />
			))}
		</LightGallery>
	);
};
