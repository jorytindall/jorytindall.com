import styles from './Container.module.css';
import { getClasses } from 'utils/getClasses';

export type SemanticElement = 'div' | 'section' | 'article' | 'aside';
export type ContainerDensity = 'default' | 'spacious' | 'packed' | 'collapse';
export type ContainerGap = 'small' | 'default' | 'large' | 'extra-large';

export interface ContainerProps {
	children?: React.ReactNode;
	/** Padding: `collapse` removes it. */
	density?: ContainerDensity;
	semanticElement?: SemanticElement;
	/** Turns on flex layout. `flexDirection`, `justify`, `align` and `gap` only apply with it. */
	isFlex?: boolean;
	flexDirection?: 'row' | 'column';
	justify?: 'normal' | 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around';
	align?: 'normal' | 'flex-start' | 'center' | 'flex-end';
	gap?: ContainerGap;
	textAlign?: 'left' | 'center' | 'right';
	className?: string;
}

const directionClass = {
	row: styles.isFlexRow,
	column: styles.isFlexColumn,
};

const justifyClass = {
	normal: styles.isFlexNormal,
	'flex-start': styles.isFlexStart,
	center: styles.isFlexCenter,
	'flex-end': styles.isFlexEnd,
	'space-between': styles.isFlexSpaceBetween,
	'space-around': styles.isFlexSpaceAround,
};

const alignClass = {
	normal: styles.isFlexAlignNormal,
	'flex-start': styles.isFlexAlignStart,
	center: styles.isFlexAlignCenter,
	'flex-end': styles.isFlexAlignEnd,
};

const gapClass: Record<ContainerGap, string> = {
	small: styles.isFlexGapSmall,
	default: styles.isFlexGapDefault,
	large: styles.isFlexGapLarge,
	'extra-large': styles.isFlexGapExtraLarge,
};

const textAlignClass = {
	left: styles.textAlignLeft,
	center: styles.textAlignCenter,
	right: styles.textAlignRight,
};

export const Container = ({
	children,
	density = 'default',
	semanticElement: Tag = 'div',
	isFlex = false,
	flexDirection,
	justify,
	align,
	gap,
	textAlign,
	className,
}: ContainerProps) => {
	const classes = getClasses([
		styles[`density_${density}`],
		isFlex && styles.isFlex,
		flexDirection && directionClass[flexDirection],
		justify && justifyClass[justify],
		align && alignClass[align],
		gap && gapClass[gap],
		textAlign && textAlignClass[textAlign],
		className,
	]);

	return <Tag className={classes}>{children}</Tag>;
};
