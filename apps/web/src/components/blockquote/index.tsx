import styles from './Blockquote.module.css';

export interface BlockquoteProps {
	children: React.ReactNode;
}

export const Blockquote = ({ children }: BlockquoteProps) => {
	return (
		<aside className={styles.wrapper}>
			<blockquote className={styles.blockquote}>&quot;{children}&quot;</blockquote>
		</aside>
	);
};
