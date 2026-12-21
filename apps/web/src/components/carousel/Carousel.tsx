'use client';

import { Children, useCallback, useSyncExternalStore } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { getClasses } from 'utils/getClasses';
import styles from './Carousel.module.css';

type CarouselOptions = Parameters<typeof useEmblaCarousel>[0];

export interface CarouselProps {
	/** One slide per child. A single child renders without controls. */
	children: React.ReactNode;
	/** Embla options, merged over the defaults (no loop, start-aligned). */
	options?: CarouselOptions;
	/** Names the carousel for screen readers. */
	label?: string;
	className?: string;
}

export const Carousel = ({ children, options, label = 'Images', className }: CarouselProps) => {
	const slides = Children.toArray(children);
	const [emblaRef, emblaApi] = useEmblaCarousel({
		loop: false,
		align: 'start',
		containScroll: 'trimSnaps',
		...options,
	});

	const subscribe = useCallback(
		(callback: () => void) => {
			if (!emblaApi) return () => {};
			emblaApi.on('select', callback);
			emblaApi.on('reInit', callback);
			return () => {
				emblaApi.off('select', callback);
				emblaApi.off('reInit', callback);
			};
		},
		[emblaApi],
	);

	const canScrollPrev = useSyncExternalStore(
		subscribe,
		() => emblaApi?.canScrollPrev() ?? false,
		() => false,
	);
	const canScrollNext = useSyncExternalStore(
		subscribe,
		() => emblaApi?.canScrollNext() ?? false,
		() => false,
	);
	const selectedIndex = useSyncExternalStore(
		subscribe,
		() => emblaApi?.selectedScrollSnap() ?? 0,
		() => 0,
	);

	const hasMultipleSlides = slides.length > 1;

	const handleControlClick = useCallback((e: React.MouseEvent, action: () => void) => {
		e.preventDefault();
		e.stopPropagation();
		action();
	}, []);

	const scrollPrev = useCallback(() => {
		emblaApi?.scrollPrev();
	}, [emblaApi]);

	const scrollNext = useCallback(() => {
		emblaApi?.scrollNext();
	}, [emblaApi]);

	const scrollTo = useCallback(
		(index: number) => {
			emblaApi?.scrollTo(index);
		},
		[emblaApi],
	);

	const wrapperClasses = getClasses([styles.wrapper, className]);

	if (!hasMultipleSlides) {
		return (
			<div className={wrapperClasses}>
				<div className={styles.singleSlide}>{slides[0]}</div>
			</div>
		);
	}

	return (
		<div
			className={wrapperClasses}
			role="region"
			aria-roledescription="carousel"
			aria-label={label}
		>
			<div className={styles.viewport} ref={emblaRef}>
				<div className={styles.container}>
					{slides.map((child, index) => (
						<div
							className={styles.slide}
							key={index}
							role="group"
							aria-roledescription="slide"
							aria-label={`${index + 1} of ${slides.length}`}
						>
							{child}
						</div>
					))}
				</div>
			</div>

			<button
				className={getClasses([
					styles.arrow,
					styles.arrowPrev,
					!canScrollPrev ? styles.arrowDisabled : null,
				])}
				onClick={(e) => handleControlClick(e, scrollPrev)}
				disabled={!canScrollPrev}
				aria-label="Previous slide"
				type="button"
			>
				<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
					<path
						d="M12.5 15L7.5 10L12.5 5"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</svg>
			</button>

			<button
				className={getClasses([
					styles.arrow,
					styles.arrowNext,
					!canScrollNext ? styles.arrowDisabled : null,
				])}
				onClick={(e) => handleControlClick(e, scrollNext)}
				disabled={!canScrollNext}
				aria-label="Next slide"
				type="button"
			>
				<svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
					<path
						d="M7.5 15L12.5 10L7.5 5"
						stroke="currentColor"
						strokeWidth="2"
						strokeLinecap="round"
						strokeLinejoin="round"
					/>
				</svg>
			</button>

			<div className={styles.dots}>
				{slides.map((_, index) => (
					<button
						key={index}
						className={getClasses([
							styles.dot,
							index === selectedIndex ? styles.dotActive : null,
						])}
						onClick={(e) => handleControlClick(e, () => scrollTo(index))}
						aria-label={`Go to slide ${index + 1}`}
						aria-current={index === selectedIndex ? 'true' : undefined}
						type="button"
					/>
				))}
			</div>
		</div>
	);
};
