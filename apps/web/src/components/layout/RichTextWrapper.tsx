import { getClasses } from 'utils/getClasses';
import styles from './RichTextWrapper.module.css';

export interface RichTextWrapperProps {
	children: React.ReactNode;
	/** Removes the default spacing. */
	collapse?: boolean;
}

export const RichTextWrapper = ({ children, collapse = false }: RichTextWrapperProps) => {
	const classes = getClasses([styles.wrapper, collapse && styles.collapse]);

	return <div className={classes}>{children}</div>;
};
