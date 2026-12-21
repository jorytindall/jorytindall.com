import Link from 'next/link';
import { getClasses } from 'utils/getClasses';
import { Headline } from 'components/typography';
import s from './ListItem.module.css';

export interface ListItemProps {
	title: string;
	children?: React.ReactNode;
	/** Makes the whole item a link. */
	link?: string;
}

/** A row in the blog, speaking and events listings. */
export const ListItem = ({ title, children, link }: ListItemProps) => {
	const heading = (
		<Headline tag="h4" size="h4" color="primary" collapse>
			{title}
		</Headline>
	);

	if (link) {
		return (
			<Link href={link} className={getClasses([s.wrapper, s.link])}>
				{heading}
				{children}
			</Link>
		);
	}

	return (
		<article className={s.wrapper}>
			{heading}
			{children}
		</article>
	);
};
