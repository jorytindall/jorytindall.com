import type { FieldErrors, RegisterOptions, UseFormRegister } from 'react-hook-form';

/**
 * Props shared by Input and TextArea. Pass `register` to wire the field into
 * react-hook-form, or `value` + `onChange` to control it yourself.
 */
export interface FieldProps {
	name: string;
	label: string;
	/** Defaults to `name`. */
	id?: string;
	placeholder?: string;
	required?: boolean;
	disabled?: boolean;
	autoFocus?: boolean;
	register?: UseFormRegister<any>;
	validationSchema?: RegisterOptions;
	/** react-hook-form's `formState.errors`. Any error on this field shows its message. */
	errors?: FieldErrors;
}

export function getFieldError(errors: FieldErrors | undefined, name: string): string | undefined {
	const message = errors?.[name]?.message;
	return typeof message === 'string' && message.length > 0 ? message : undefined;
}
