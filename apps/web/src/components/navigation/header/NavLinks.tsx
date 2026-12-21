import { motion } from 'framer-motion';
import styles from './NavLinks.module.css';

const staggerItems = {
	hidden: {
		opacity: 0,
	},
	enter: {
		opacity: 1,
		transition: {
			staggerChildren: 0.025,
		},
	},
};

export interface NavLinksProps {
	children: React.ReactNode;
	/** Whether the menu is open; drives the stagger animation. */
	overlay: boolean;
}

const NavLinks = ({ children, overlay }: NavLinksProps) => {
	return (
		<motion.ul
			variants={staggerItems}
			initial="hidden"
			animate={overlay ? 'enter' : 'hidden'}
			className={styles.linkWrapper}
		>
			{children}
		</motion.ul>
	);
};

export { NavLinks };
