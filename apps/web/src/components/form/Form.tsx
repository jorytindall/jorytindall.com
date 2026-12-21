import styles from './Form.module.css';

export interface FormProps {
	children: React.ReactNode;
	name?: string;
	method?: 'post' | 'get';
	/** A URL, or a server action. */
	action?: string | ((formData: FormData) => void | Promise<void>);
	onSubmit?: React.FormEventHandler<HTMLFormElement>;
	/** Skip the browser's built-in validation, e.g. when react-hook-form validates. */
	noValidate?: boolean;
}

export const Form = ({ children, name, method, action, onSubmit, noValidate }: FormProps) => {
	return (
		<form
			name={name}
			method={method}
			action={action}
			onSubmit={onSubmit}
			noValidate={noValidate}
			className={styles.form}
		>
			{children}
		</form>
	);
};
