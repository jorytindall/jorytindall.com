import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useForm } from 'react-hook-form';
import { describe, expect, it, vi } from 'vitest';
import { Form } from './Form';
import { Honeypot } from './Honeypot';
import { Input } from './Input';
import { TextArea } from './TextArea';

const EmailForm = ({ onValid }: { onValid: (data: unknown) => void }) => {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm();
	return (
		<Form onSubmit={handleSubmit(onValid)} noValidate>
			<Input
				name="email"
				label="Email"
				type="email"
				register={register}
				errors={errors}
				validationSchema={{
					required: 'Email is required',
					pattern: { value: /\S+@\S+\.\S+/, message: 'Invalid email address' },
				}}
			/>
			<TextArea
				name="message"
				label="Message"
				register={register}
				errors={errors}
				validationSchema={{ required: 'Message is required' }}
			/>
			<Honeypot register={register} />
			<button type="submit">Send</button>
		</Form>
	);
};

describe('Input', () => {
	it('labels the field, using name as the id by default', () => {
		render(<Input name="email" label="Email" />);
		const input = screen.getByLabelText('Email');
		expect(input).toHaveAttribute('id', 'email');
		expect(input).toHaveAttribute('name', 'email');
		expect(input).toHaveAttribute('type', 'text');
	});

	it('works as a controlled input without react-hook-form', async () => {
		const onChange = vi.fn();
		render(<Input name="password" label="Code" type="password" value="" onChange={onChange} />);
		await userEvent.type(screen.getByLabelText('Code'), 'x');
		expect(onChange).toHaveBeenCalled();
	});

	it('can be disabled, alone or with react-hook-form', () => {
		const Registered = () => {
			const { register } = useForm();
			return <TextArea name="message" label="Message" register={register} disabled />;
		};
		render(
			<>
				<Input name="email" label="Email" disabled />
				<Registered />
			</>,
		);
		expect(screen.getByLabelText('Email')).toBeDisabled();
		expect(screen.getByLabelText('Message')).toBeDisabled();
	});

	it('shows any error type, not only required and minLength', () => {
		render(
			<Input
				name="email"
				label="Email"
				errors={{ email: { type: 'pattern', message: 'Invalid email address' } }}
			/>,
		);
		const input = screen.getByLabelText('Email');
		expect(screen.getByRole('alert')).toHaveTextContent('Invalid email address');
		expect(input).toHaveAttribute('aria-invalid', 'true');
		expect(input).toHaveAttribute('aria-describedby', 'email-error');
	});
});

describe('TextArea', () => {
	it('renders without react-hook-form instead of crashing', () => {
		render(<TextArea name="message" label="Message" rows={4} />);
		const textarea = screen.getByLabelText('Message');
		expect(textarea.tagName).toBe('TEXTAREA');
		expect(textarea).toHaveAttribute('rows', '4');
	});
});

describe('Form with react-hook-form', () => {
	it('shows the pattern message for a malformed email, and required for an empty message', async () => {
		const onValid = vi.fn();
		render(<EmailForm onValid={onValid} />);
		await userEvent.type(screen.getByLabelText('Email'), 'not-an-email');
		await userEvent.click(screen.getByRole('button', { name: 'Send' }));

		expect(await screen.findByText('Invalid email address')).toBeInTheDocument();
		expect(screen.getByText('Message is required')).toBeInTheDocument();
		expect(onValid).not.toHaveBeenCalled();
	});

	it('submits valid values, with the honeypot empty', async () => {
		const onValid = vi.fn();
		render(<EmailForm onValid={onValid} />);
		await userEvent.type(screen.getByLabelText('Email'), 'fan@example.com');
		await userEvent.type(screen.getByLabelText('Message'), 'Hello');
		await userEvent.click(screen.getByRole('button', { name: 'Send' }));

		await vi.waitFor(() => expect(onValid).toHaveBeenCalled());
		expect(onValid.mock.calls[0][0]).toEqual({
			email: 'fan@example.com',
			message: 'Hello',
			website: '',
		});
	});
});
