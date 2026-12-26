import { Icon } from 'components/icon';
import s from './Burger.module.css';

export interface BurgerProps {
	/** Whether the menu is open. */
	overlay: boolean;
	toggle: (open: boolean) => void;
}

const Burger = ({ overlay, toggle }: BurgerProps) => {
	return (
		<button
			type="button"
			className={s.burger}
			aria-label="Toggle navigation menu"
			aria-expanded={overlay}
			onClick={() => toggle(!overlay)}
		>
			<span>Menu</span>
			{!overlay && <Icon name="menu" className={s.menuIcon} />}
			{overlay && (
				<span role="img" aria-label="open menu" className={s.burgerEmoji}>
					🍔
				</span>
			)}
		</button>
	);
};

export { Burger };
