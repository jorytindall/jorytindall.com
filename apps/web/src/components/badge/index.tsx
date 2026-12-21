import { getClasses } from 'utils/getClasses';
import styles from './Badge.module.css';

export type BadgeVariant = 'primary' | 'secondary' | 'tertiary' | 'inverse';
export type BadgeAppearance = 'outlined' | 'filled';

export interface BadgeProps {
	children: React.ReactNode;
	variant?: BadgeVariant;
	/**
	 * `outlined` draws the variant colour as border and text; `filled` uses it as the
	 * background. Defaults to `filled` for `inverse` and `outlined` otherwise, which is
	 * how each variant has always looked.
	 */
	appearance?: BadgeAppearance;
	className?: string;
}

export const Badge = ({ children, variant = 'primary', appearance, className }: BadgeProps) => {
	const resolvedAppearance = appearance ?? (variant === 'inverse' ? 'filled' : 'outlined');
	const classes = getClasses([
		styles[variant],
		resolvedAppearance === 'filled' ? styles.filled : styles.outlined,
		className,
	]);

	return <span className={classes}>{children}</span>;
};
