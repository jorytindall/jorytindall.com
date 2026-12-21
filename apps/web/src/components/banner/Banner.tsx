import Link from 'next/link';
import { RichText } from 'components/rich-text';
import { Paragraph } from 'components/typography';
import { internalHref } from 'utils/linkResolver';
import type { PortableTextValue } from 'types/sanity';
import styles from './Banner.module.css';

export interface BannerLink {
	type?: 'internal' | 'customInternal' | 'external';
	internalLink?: { _type?: string; slug?: string | null } | null;
	customLink?: string;
	externalLink?: string;
	target?: '_self' | '_blank';
}

export interface BannerProps {
	title?: string;
	content?: PortableTextValue;
	link?: BannerLink | null;
}

function resolveHref(link?: BannerLink | null): string | null {
	switch (link?.type) {
		case 'internal':
			return internalHref(link.internalLink);
		case 'customInternal':
			return link.customLink || null;
		case 'external':
			return link.externalLink || null;
		default:
			return null;
	}
}

/** The site-wide announcement bar. Links when it has a resolvable link, otherwise just shows. */
export const Banner = ({ title, content, link }: BannerProps) => {
	const body = (
		<>
			{title && (
				<Paragraph variant="secondary" color="primary" collapse>
					<strong>{title}</strong>
				</Paragraph>
			)}
			{content && <RichText value={content} />}
		</>
	);

	const href = resolveHref(link);

	if (!href) {
		return <div className={styles.banner}>{body}</div>;
	}

	if (link?.type === 'external') {
		return (
			<a
				href={href}
				target={link.target}
				rel={link.target === '_blank' ? 'noopener noreferrer' : undefined}
				className={styles.banner}
			>
				{body}
			</a>
		);
	}

	return (
		<Link href={href} className={styles.banner}>
			{body}
		</Link>
	);
};
