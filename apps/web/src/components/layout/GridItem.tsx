import { getClasses } from 'utils/getClasses';
import { Container } from './Container';
import s from './GridItem.module.css';

export type GridTrack = '1' | '2' | '3';

export interface GridItemProps {
	children: React.ReactNode;
	/** The GridWrapper column to start in. Column 2 is the content column. */
	gridColumn?: GridTrack;
	/** How many columns to span. */
	gridSpan?: GridTrack;
	className?: string;
}

/** A section placed on the GridWrapper's three-column grid. */
export const GridItem = ({ children, gridColumn = '2', gridSpan, className }: GridItemProps) => {
	const columnClass: Record<GridTrack, string> = {
		'1': s.gridColumn1,
		'2': s.gridColumn2,
		'3': s.gridColumn3,
	};

	const spanClass: Record<GridTrack, string> = {
		'1': s.gridSpan1,
		'2': s.gridSpan2,
		'3': s.gridSpan3,
	};

	const classes = getClasses([
		columnClass[gridColumn],
		gridSpan && spanClass[gridSpan],
		className,
	]);

	return (
		<Container semanticElement="section" className={classes}>
			{children}
		</Container>
	);
};
