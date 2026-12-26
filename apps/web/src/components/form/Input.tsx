import { Label } from './Label';
import { ItemWrapper } from './ItemWrapper';
import { FieldError } from './FieldError';
import { getFieldError, type FieldProps } from './fieldProps';
import styles from './Input.module.css';

export type InputType = 'text' | 'email' | 'tel' | 'number' | 'password' | 'url';

export interface InputProps extends FieldProps {
	type?: InputType;
	value?: string;
	onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

export const Input = ({
	name,
	label,
	id = name,
	type = 'text',
	placeholder,
	required,
	disabled,
	autoFocus,
	register,
	validationSchema,
	errors,
	value,
	onChange,
}: InputProps) => {
	const error = getFieldError(errors, name);
	const errorId = `${id}-error`;
	const fieldProps = register ? register(name, validationSchema) : { name, value, onChange };

	return (
		<ItemWrapper>
			<Label htmlFor={id}>{label}</Label>
			<input
				id={id}
				type={type}
				placeholder={placeholder}
				required={required}
				disabled={disabled}
				autoFocus={autoFocus}
				className={styles.input}
				aria-invalid={error ? true : undefined}
				aria-describedby={error ? errorId : undefined}
				{...fieldProps}
			/>
			{error && <FieldError id={errorId}>{error}</FieldError>}
		</ItemWrapper>
	);
};
