import styles from './Body.module.css';
import { getClasses } from 'utils/getClasses';
import type { TextColor } from './Headline';

export type ParagraphVariant = 'lead' | 'primary' | 'secondary';

export interface ParagraphProps {
	children: React.ReactNode;
	/** The step on the body type scale: `lead` is largest, `secondary` smallest. */
	variant?: ParagraphVariant;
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

export const Paragraph = ({
	children,
	variant = 'primary',
	color = 'secondary',
	collapse = false,
	className,
}: ParagraphProps) => {
	const classes = getClasses([
		styles[variant],
		colorClass[color],
		collapse && styles.collapse,
		className,
	]);

	return <p className={classes}>{children}</p>;
};

export interface CodeProps {
	children: React.ReactNode;
}

/** Inline code. */
export const Code = ({ children }: CodeProps) => {
	return <code className={styles.code}>{children}</code>;
};
