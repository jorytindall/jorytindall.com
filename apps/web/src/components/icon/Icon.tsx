import type { IconDefinition } from './icons';
import { icons, type IconName } from './icons';

export interface IconProps {
	name: IconName;
	/** Width and height in pixels. */
	size?: number;
	/** Any CSS colour. Defaults to the surrounding text colour. */
	color?: string;
	/** Announced to screen readers. Leave out for a decorative icon. */
	label?: string;
	className?: string;
}

export const Icon = ({ name, size = 24, color = 'currentColor', label, className }: IconProps) => {
	const icon: IconDefinition | undefined = icons[name];

	if (!icon) {
		return null;
	}

	return (
		<svg
			width={size}
			height={size}
			viewBox={icon.viewBox ?? '0 0 24 24'}
			fill="currentColor"
			className={className}
			style={{ color }}
			{...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
		>
			{icon.content}
		</svg>
	);
};
