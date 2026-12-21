import Link from 'next/link';
import Image from 'next/image';
import { Carousel } from 'components/carousel';
import { getClasses } from 'utils/getClasses';
import styles from './BentoItem.module.css';

export interface BentoItemImage {
	src: string;
	alt: string;
}

export type BentoBackground = 'primary' | 'secondary' | 'tertiary' | 'light' | 'dark';
export type BentoSize = 'small' | 'medium' | 'large' | 'x-large' | 'full';
export type BentoSpacing = 'none' | 'small' | 'medium' | 'large' | 'x-large';

export interface BentoItemProps {
	children?: React.ReactNode;
	background?: BentoBackground;
	/** Width on the BentoBox grid. */
	size?: BentoSize;
	padding?: BentoSpacing;
	gap?: BentoSpacing;
	/** Pushes the first and last children to the top and bottom. */
	isJustified?: boolean;
	/** Makes the whole card a link, with hover styles. */
	href?: string;
	/** One image. Ignored when `images` has any. */
	image?: BentoItemImage;
	/** Several images, shown in a carousel. */
	images?: BentoItemImage[];
	imagePosition?: 'top' | 'bottom';
	/** The `sizes` attribute for the image(s). */
	imageSizes?: string;
	className?: string;
}

const backgroundClass: Record<BentoBackground, string> = {
	primary: styles.primary,
	secondary: styles.secondary,
	tertiary: styles.tertiary,
	// The stylesheet calls it `white`; `light` previously mapped to nothing.
	light: styles.white,
	dark: styles.dark,
};

const sizeClass: Record<BentoSize, string> = {
	small: styles.sizeSmall,
	medium: styles.sizeMedium,
	large: styles.sizeLarge,
	'x-large': styles.sizeXLarge,
	full: styles.sizeFull,
};

const paddingClass: Record<BentoSpacing, string> = {
	none: styles.paddingNone,
	small: styles.paddingSmall,
	medium: styles.paddingMedium,
	large: styles.paddingLarge,
	'x-large': styles.paddingXLarge,
};

const gapClass: Record<BentoSpacing, string> = {
	none: styles.gapNone,
	small: styles.gapSmall,
	medium: styles.gapMedium,
	large: styles.gapLarge,
	'x-large': styles.gapXLarge,
};

export const BentoItem = ({
	children,
	background,
	size = 'medium',
	padding = 'medium',
	gap,
	isJustified = false,
	href,
	image,
	images,
	imagePosition = 'top',
	imageSizes,
	className,
}: BentoItemProps) => {
	const outerClasses = getClasses([
		styles.outer,
		background && backgroundClass[background],
		sizeClass[size],
		href && styles.isInteractive,
		className,
	]);

	const innerClasses = getClasses([
		styles.inner,
		paddingClass[padding],
		gap && gapClass[gap],
		isJustified && styles.isJustified,
	]);

	let media: React.ReactNode = null;
	if (images && images.length > 0) {
		media = (
			<div className={styles.imageWrapper}>
				<Carousel>
					{images.map((img, index) => (
						<Image key={index} src={img.src} alt={img.alt} fill sizes={imageSizes} />
					))}
				</Carousel>
			</div>
		);
	} else if (image) {
		media = (
			<div className={styles.imageWrapper}>
				<Image src={image.src} alt={image.alt} fill sizes={imageSizes} />
			</div>
		);
	}

	const content = (
		<>
			{imagePosition === 'top' && media}
			<div className={innerClasses}>{children}</div>
			{imagePosition === 'bottom' && media}
		</>
	);

	if (href) {
		return (
			<Link href={href} className={outerClasses}>
				{content}
			</Link>
		);
	}

	return <article className={outerClasses}>{content}</article>;
};
