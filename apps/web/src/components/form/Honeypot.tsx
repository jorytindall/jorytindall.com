import type { UseFormRegister } from 'react-hook-form';
import styles from './Honeypot.module.css';

export interface HoneypotProps {
	/** The field bots fill in. A submission with it set should be dropped. */
	name?: string;
	register?: UseFormRegister<any>;
}

/** A visually hidden field that only bots fill in. */
export const Honeypot = ({ name = 'website', register }: HoneypotProps) => {
	return (
		<div className={styles.honeypot} aria-hidden="true">
			<label htmlFor={name}>Website</label>
			<input
				type="text"
				name={name}
				id={name}
				placeholder="https://example.com"
				tabIndex={-1}
				autoComplete="off"
				{...(register ? register(name) : {})}
			/>
		</div>
	);
};
