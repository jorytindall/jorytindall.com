import { getClasses } from 'utils/getClasses';
import type { SemanticElement } from './Container';
import s from './CenteredWrapper.module.css';

export interface CenteredWrapperProps {
	children: React.ReactNode;
	semanticElement?: SemanticElement;
	/** Removes the top and bottom padding. */
	collapseY?: boolean;
	/** Removes the left and right padding. */
	collapseX?: boolean;
}

/** A centred, readable-width column (85ch) for page content. */
export const CenteredWrapper = ({
	children,
	semanticElement: Tag = 'div',
	collapseY = false,
	collapseX = false,
}: CenteredWrapperProps) => {
	const classes = getClasses([s.wrapper, collapseY && s.collapseY, collapseX && s.collapseX]);

	return <Tag className={classes}>{children}</Tag>;
};
