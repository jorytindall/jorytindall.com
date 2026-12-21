import type { PortableTextBlock } from '@portabletext/react';

/** A Sanity image field as GROQ returns it without dereferencing the asset. */
export interface SanityImage {
	_type?: string;
	_key?: string;
	asset?: { _ref: string; _type?: string };
	alternativeText?: string;
	caption?: string;
}

/** A custom object inside Portable Text, such as a code block, playlist or callout. */
export interface PortableTextObject {
	_type: string;
	_key?: string;
	[field: string]: unknown;
}

/** A Portable Text field: text blocks plus any custom objects placed among them. */
export type PortableTextValue = (PortableTextBlock | PortableTextObject)[];
