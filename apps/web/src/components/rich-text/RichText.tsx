import { PortableText } from '@portabletext/react';
import type { PortableTextValue } from 'types/sanity';
import { Components } from './Components';

export interface RichTextProps {
	/** Renders nothing when empty. */
	value?: PortableTextValue | null;
}

/** Renders a Sanity Portable Text field with the site's block, mark and type components. */
export const RichText = ({ value }: RichTextProps) => {
	if (!value || value.length === 0) {
		return null;
	}

	return <PortableText value={value} components={Components} />;
};
