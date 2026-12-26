import Link from 'next/link';
import styles from './Footer.module.css';
import { Paragraph } from 'components/typography';
import { AvatarLink } from 'components/avatar';

export interface FooterLink {
	_key: string;
	link: string;
}

export interface FooterProps {
	internalLinks?: (FooterLink & { title: string })[];
	socialLinks?: (FooterLink & { text: string })[];
}

export const Footer = ({ internalLinks = [], socialLinks = [] }: FooterProps) => {
	return (
		<footer className={styles.footer}>
			<div className={styles.copyright}>
				<AvatarLink />
				<Paragraph collapse>
					Copyright &copy; Jory Tindall {new Date().getFullYear()}
				</Paragraph>
			</div>
			<div className={styles.internalLinks}>
				{internalLinks.map((link) => {
					return (
						<Link href={link.link} key={link._key} className={styles.link}>
							{link.title}
						</Link>
					);
				})}
			</div>
			<div className={styles.externalLinks}>
				{socialLinks.map((link) => {
					return (
						<a
							target="_blank"
							rel="noopener noreferrer"
							href={link.link}
							className={styles.link}
							key={link._key}
						>
							{link.text}
						</a>
					);
				})}
			</div>
		</footer>
	);
};
