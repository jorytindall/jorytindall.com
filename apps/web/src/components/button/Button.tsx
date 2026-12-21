'use client';

import styles from './Button.module.css';
import { getClasses } from 'utils/getClasses';

export type ButtonVariant = 'primary' | 'secondary' | 'inverse';
export type ButtonSize = 'small' | 'default' | 'large';

export interface ButtonProps {
	children: React.ReactNode;
	/** Renders an anchor instead of a button. */
	href?: string;
	variant?: ButtonVariant;
	size?: ButtonSize;
	/** Only applies when there is no `href`. Defaults to `button` so it never submits by accident. */
	type?: 'button' | 'submit' | 'reset';
	/** Adds the `download` attribute. Only applies with `href`. */
	isDownload?: boolean;
	isFullWidth?: boolean;
	/** Only applies when there is no `href`: anchors cannot be disabled. */
	disabled?: boolean;
	/** Only applies with `href`. `_blank` adds `rel="noopener noreferrer"` unless `rel` is set. */
	target?: '_self' | '_blank';
	rel?: string;
	className?: string;
	onClick?: (event: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
}

export const Button = ({
	children,
	href,
	variant = 'primary',
	size = 'default',
	type = 'button',
	isDownload,
	isFullWidth,
	disabled,
	target,
	rel,
	className,
	onClick,
}: ButtonProps) => {
	const classes = getClasses([
		styles[variant],
		styles[size],
		isFullWidth && styles.fullWidth,
		className,
	]);

	if (!href) {
		return (
			<button type={type} className={classes} disabled={disabled} onClick={onClick}>
				{children}
			</button>
		);
	}

	// A plain anchor rather than next/link: several hrefs point at route handlers
	// (`/resume.json`, `/resume.pdf`) or other origins, which client navigation can't serve.
	return (
		<a
			href={href}
			className={classes}
			download={isDownload || undefined}
			target={target}
			rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
			onClick={onClick}
		>
			{children}
		</a>
	);
};
