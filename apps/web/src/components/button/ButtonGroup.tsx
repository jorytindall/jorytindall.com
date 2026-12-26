import styles from './ButtonGroup.module.css';
import { getClasses } from 'utils/getClasses';

export interface ButtonGroupProps {
	children: React.ReactNode;
}

export const ButtonGroup = ({ children }: ButtonGroupProps) => {
	const classes = getClasses([styles.buttonGroup]);

	return <div className={classes}>{children}</div>;
};
