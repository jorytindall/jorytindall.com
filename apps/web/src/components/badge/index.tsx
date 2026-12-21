import { getClasses } from 'utils/getClasses';
import styles from './Badge.module.css';

export type BadgeVariant = 'primary' | 'secondary' | 'tertiary' | 'inverse';

export interface BadgeProps {
	children: React.ReactNode;
	variant?: BadgeVariant;
	className?: string;
}

export const Badge = ({ children, variant = 'primary', className }: BadgeProps) => {
	const classes = getClasses([styles[variant], className]);

	return <span className={classes}>{children}</span>;
};
