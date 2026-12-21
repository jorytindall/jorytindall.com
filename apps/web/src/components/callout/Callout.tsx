import { Headline, Paragraph } from 'components/typography';
import s from './Callout.module.css';

export interface CalloutProps {
	headline?: string;
	subtitle?: string;
	children?: React.ReactNode;
}

/** A note set apart from the surrounding body copy. */
export const Callout = ({ headline, subtitle, children }: CalloutProps) => {
	return (
		<section className={s.wrapper}>
			{headline && (
				<Headline tag="h4" collapse>
					{headline}
				</Headline>
			)}
			{subtitle && <Paragraph collapse>{subtitle}</Paragraph>}
			{children}
		</section>
	);
};
