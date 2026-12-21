import s from './FieldError.module.css';

export interface FieldErrorProps {
	/** Links the message to its field through `aria-describedby`. */
	id?: string;
	children: React.ReactNode;
}

/** A validation message under a form field. Announced to screen readers when it appears. */
export const FieldError = ({ id, children }: FieldErrorProps) => {
	return (
		<p id={id} className={s.formError} role="alert">
			{children}
		</p>
	);
};
