import { useSyncExternalStore } from 'react';
import { useTheme } from 'next-themes';
import { Icon } from 'components/icon';
import { getClasses } from 'utils/getClasses';
import s from './ThemePicker.module.css';

const emptySubscribe = () => () => {};

const ThemePicker = () => {
	const mounted = useSyncExternalStore(
		emptySubscribe,
		() => true,
		() => false,
	);
	const { theme, setTheme } = useTheme();

	if (!mounted) {
		return null;
	}

	const lightClasses = getClasses([s.themeButton, theme === 'light' ? s.current : null]);

	const darkClasses = getClasses([s.themeButton, theme === 'dark' ? s.current : null]);

	const systemClasses = getClasses([s.themeButton, theme === 'system' ? s.current : null]);

	return (
		<div className={s.themePicker}>
			<button
				type="button"
				aria-pressed={theme === 'light'}
				onClick={() => setTheme('light')}
				className={lightClasses}
				aria-label="Use light theme"
			>
				<Icon name="sun" className={s.themeIcon} />
				<span className={s.buttonText}>Light theme</span>
			</button>
			<button
				className={darkClasses}
				type="button"
				aria-pressed={theme === 'dark'}
				onClick={() => setTheme('dark')}
				aria-label="Use dark theme"
			>
				<Icon name="moon" className={s.themeIcon} />
				<span className={s.buttonText}>Dark theme</span>
			</button>
			<button
				className={systemClasses}
				type="button"
				aria-pressed={theme === 'system'}
				onClick={() => setTheme('system')}
				aria-label="Use system theme"
			>
				<Icon name="computer" className={s.themeIcon} />
				<span className={s.buttonText}>System theme</span>
			</button>
		</div>
	);
};

export { ThemePicker };
