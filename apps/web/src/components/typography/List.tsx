import styles from './List.module.css';

export interface ItemProps {
	children: React.ReactNode;
}

export interface ListProps {
	children: React.ReactNode;
	/** `ul` for bullets, `ol` for numbers. */
	type?: 'ul' | 'ol';
}

export const Item = ({ children }: ItemProps) => <li className={styles.item}>{children}</li>;

export const List = ({ type = 'ul', children }: ListProps) =>
	type === 'ol' ? (
		<ol className={styles.ordered}>{children}</ol>
	) : (
		<ul className={styles.unordered}>{children}</ul>
	);
