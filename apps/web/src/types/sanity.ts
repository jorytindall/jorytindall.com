import type { PortableTextBlock } from '@portabletext/react';

/** A Sanity image field as GROQ returns it without dereferencing the asset. */
export interface SanityImage {
	_type?: string;
	_key?: string;
	asset?: { _ref: string; _type?: string };
	alternativeText?: string;
	caption?: string;
}

/** A Portable Text field. */
export type PortableTextValue = PortableTextBlock[];
