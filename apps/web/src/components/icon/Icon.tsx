import type { IconDefinition } from './icons';
import { icons, type IconName } from './icons';

export interface IconProps {
	name: IconName;
	/** Width and height: pixels, or a CSS length such as `1em` to follow the text. */
	size?: number | string;
	/** Any CSS colour. Defaults to the surrounding text colour, or what `className` sets. */
	color?: string;
	/** Announced to screen readers. Leave out for a decorative icon. */
	label?: string;
	className?: string;
}

export const Icon = ({ name, size = 24, color, label, className }: IconProps) => {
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
			style={color ? { color } : undefined}
			{...(label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true })}
		>
			{icon.content}
		</svg>
	);
};
