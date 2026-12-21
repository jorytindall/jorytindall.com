import styles from './GridWrapper.module.css';

export interface GridWrapperProps {
	children: React.ReactNode;
}

/** The three-column page grid that ModuleRenderer and detail pages lay sections onto. */
export const GridWrapper = ({ children }: GridWrapperProps) => (
	<section className={styles.gridWrapper}>{children}</section>
);
