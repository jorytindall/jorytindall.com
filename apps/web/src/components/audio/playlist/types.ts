import type { RefObject } from 'react';

export interface Track {
	title: string;
	artist?: string;
	/** A Sanity file field (`{ asset: { _ref } }`). */
	file: { asset?: { _ref: string } };
}

export type AudioRef = RefObject<HTMLAudioElement | null>;
export type RangeRef = RefObject<HTMLInputElement | null>;
