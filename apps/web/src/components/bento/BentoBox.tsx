import { getClasses } from 'utils/getClasses';
import styles from './BentoBox.module.css';

export interface BentoBoxProps {
	children: React.ReactNode;
	/** Spans the full viewport width rather than the content width. */
	isFullBleed?: boolean;
	className?: string;
}

/** The grid that BentoItems sit on. */
export const BentoBox = ({ children, isFullBleed = true, className }: BentoBoxProps) => {
	const classes = getClasses([styles.wrapper, isFullBleed && styles.isFullBleed, className]);

	return <section className={classes}>{children}</section>;
};
