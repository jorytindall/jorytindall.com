import styles from './Headline.module.css';
import { getClasses } from 'utils/getClasses';

export type HeadlineTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p';
export type HeadlineSize = 'mega' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
export type TextColor = 'primary' | 'secondary' | 'light';

export interface HeadlineProps {
	children: React.ReactNode;
	/** The element rendered. Pick it for the document outline, not the look. */
	tag?: HeadlineTag;
	/** The visual size. Defaults to the size matching `tag` (`h1` for `p`). */
	size?: HeadlineSize;
	/** `light` is for dark surfaces. */
	color?: TextColor;
	/** Removes the default margin and padding. */
	collapse?: boolean;
	className?: string;
}

const colorClass: Record<TextColor, string> = {
	primary: styles.colorPrimary,
	secondary: styles.colorSecondary,
	light: styles.colorLight,
};

export const Headline = ({
	children,
	tag = 'h1',
	size,
	color,
	collapse = false,
	className,
}: HeadlineProps) => {
	const Tag = tag;
	const resolvedSize: HeadlineSize = size ?? (tag === 'p' ? 'h1' : tag);

	const classes = getClasses([
		styles[resolvedSize],
		color && colorClass[color],
		collapse && styles.collapse,
		className,
	]);

	return <Tag className={classes}>{children}</Tag>;
};
