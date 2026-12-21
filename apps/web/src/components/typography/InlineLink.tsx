import Link from 'next/link';
import { getClasses } from 'utils/getClasses';
import styles from './InlineLink.module.css';

export type InlineLinkVariant = 'primary' | 'secondary' | 'tertiary';

export interface InlineLinkProps {
	children: React.ReactNode;
	href: string;
	/**
	 * Routes with next/link (client-side, same tab). Leave false for other origins
	 * and for route handlers such as `/resume.pdf`, which client navigation can't serve.
	 */
	isInternal?: boolean;
	/** Ignored when `isInternal`. Defaults to a new tab. */
	target?: '_self' | '_blank';
	/** Defaults to `noopener noreferrer` when the target is `_blank`. */
	rel?: string;
	variant?: InlineLinkVariant;
	className?: string;
}

const variantClass: Record<InlineLinkVariant, string> = {
	primary: styles.linkPrimary,
	secondary: styles.linkSecondary,
	tertiary: styles.linkTertiary,
};

export const InlineLink = ({
	children,
	href,
	isInternal = false,
	target = '_blank',
	rel,
	variant = 'primary',
	className,
}: InlineLinkProps) => {
	const classes = getClasses([styles.link, variantClass[variant], className]);

	if (isInternal) {
		return (
			<Link href={href} className={classes}>
				{children}
			</Link>
		);
	}

	return (
		<a
			href={href}
			target={target}
			rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
			className={classes}
		>
			{children}
		</a>
	);
};
