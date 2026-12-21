import styles from './PageTitle.module.css';

export interface PageTitleProps {
	/** The small label with an arrow, e.g. the section name. */
	title?: string;
	/** The large page heading, rendered as the page's h1. */
	megaTitle?: string;
}

export const PageTitle = ({ title, megaTitle }: PageTitleProps) => {
	return (
		<section className={styles.pageTitle}>
			{title && (
				<p className={styles.titleParagraph}>
					{title}
					<svg
						width="40"
						height="40"
						viewBox="0 0 40 40"
						aria-hidden="true"
						focusable="false"
					>
						<path d="M19 26.3427V8H21V26.3427C22.65 24.3037 25.1727 23 28 23V25C24.134 25 21 28.134 21 32H19C19 28.134 15.866 25 12 25V23C14.8273 23 17.35 24.3037 19 26.3427Z" />
					</svg>
				</p>
			)}
			{megaTitle && <h1 className={styles.titleHeadline}>{megaTitle}</h1>}
		</section>
	);
};
