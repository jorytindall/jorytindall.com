import { getClasses } from 'utils/getClasses';
import s from './StatCard.module.css';

type Spacing = 'none' | 'small' | 'medium' | 'large';

export interface StatCardProps {
	children: React.ReactNode;
	orientation?: 'vertical' | 'horizontal';
	variant?: 'primary' | 'secondary';
	padding?: Spacing;
	gap?: Spacing;
	className?: string;
}

const paddingClass: Record<Spacing, string> = {
	none: s.paddingNone,
	small: s.paddingSm,
	medium: s.paddingMd,
	large: s.paddingLg,
};

const gapClass: Record<Spacing, string> = {
	none: s.gapNone,
	small: s.gapSm,
	medium: s.gapMd,
	large: s.gapLg,
};

export const StatCard = ({
	children,
	orientation = 'vertical',
	variant = 'primary',
	padding = 'medium',
	gap = 'medium',
	className,
}: StatCardProps) => {
	const classes = getClasses([
		s.statCard,
		orientation === 'horizontal' ? s.horizontal : s.vertical,
		variant === 'secondary' ? s.secondary : s.primary,
		paddingClass[padding],
		gapClass[gap],
		className,
	]);

	return <div className={classes}>{children}</div>;
};
