import { ThemePicker } from './ThemePicker';
import { Burger } from './Burger';
import { NowPlaying } from 'components/now-playing';
import s from './NavTrigger.module.css';

import type { BurgerProps } from './Burger';

const NavTrigger = ({ overlay, toggle }: BurgerProps) => {
	return (
		<div className={s.outerWrapper}>
			<NowPlaying />
			<div className={s.innerWrapper}>
				<ThemePicker />
				<span className={s.divider}></span>
				<Burger overlay={overlay} toggle={toggle} />
			</div>
		</div>
	);
};

export { NavTrigger };
