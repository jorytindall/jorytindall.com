import { Label } from './Label';
import { ItemWrapper } from './ItemWrapper';
import { FieldError } from './FieldError';
import { getFieldError, type FieldProps } from './fieldProps';
import styles from './TextArea.module.css';

export interface TextAreaProps extends FieldProps {
	rows?: number;
	value?: string;
	onChange?: (event: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

export const TextArea = ({
	name,
	label,
	id = name,
	rows = 8,
	placeholder,
	required,
	disabled,
	autoFocus,
	register,
	validationSchema,
	errors,
	value,
	onChange,
}: TextAreaProps) => {
	const error = getFieldError(errors, name);
	const errorId = `${id}-error`;
	const fieldProps = register ? register(name, validationSchema) : { name, value, onChange };

	return (
		<ItemWrapper>
			<Label htmlFor={id}>{label}</Label>
			<textarea
				id={id}
				rows={rows}
				placeholder={placeholder}
				required={required}
				disabled={disabled}
				autoFocus={autoFocus}
				className={styles.textarea}
				aria-invalid={error ? true : undefined}
				aria-describedby={error ? errorId : undefined}
				{...fieldProps}
			/>
			{error && <FieldError id={errorId}>{error}</FieldError>}
		</ItemWrapper>
	);
};
