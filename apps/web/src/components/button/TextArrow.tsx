import { getClasses } from 'utils/getClasses';
import styles from './TextArrow.module.css';

export type TextArrowVariant = 'primary' | 'neutral' | 'inverse';

export interface TextArrowProps {
	children: React.ReactNode;
	/** Renders an anchor instead of a button. */
	href?: string;
	/** `inverse` is for dark surfaces. */
	variant?: TextArrowVariant;
	target?: '_self' | '_blank';
	/** `_blank` adds `rel="noopener noreferrer"` unless this is set. */
	rel?: string;
	className?: string;
	onClick?: (event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
}

const variantClass: Record<TextArrowVariant, string> = {
	primary: styles.variantPrimary,
	neutral: styles.variantNeutral,
	inverse: styles.variantInverse,
};

const Arrow = () => (
	<svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
		<path d="M19 26.3427V8H21V26.3427C22.65 24.3037 25.1727 23 28 23V25C24.134 25 21 28.134 21 32H19C19 28.134 15.866 25 12 25V23C14.8273 23 17.35 24.3037 19 26.3427Z" />
	</svg>
);

export const TextArrow = ({
	children,
	href,
	variant = 'primary',
	target,
	rel,
	className,
	onClick,
}: TextArrowProps) => {
	const classes = getClasses([styles.textArrow, variantClass[variant], className]);

	if (!href) {
		return (
			<button type="button" className={classes} onClick={onClick}>
				{children}
				<Arrow />
			</button>
		);
	}

	return (
		<a
			href={href}
			target={target}
			rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
			className={classes}
			onClick={onClick}
		>
			{children}
			<Arrow />
		</a>
	);
};
