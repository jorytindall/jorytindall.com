import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { fn } from 'storybook/test';
import { Button } from 'components/button';
import { Form } from './Form';
import { Input } from './Input';
import { TextArea } from './TextArea';
import { Label } from './Label';
import { FieldError } from './FieldError';
import { Honeypot } from './Honeypot';

const meta = {
	title: 'Components/Form',
	component: Form,
	args: { children: null, onSubmit: fn() },
} satisfies Meta<typeof Form>;

export default meta;
type Story = StoryObj<typeof meta>;

/** The contact form's fields, wired to react-hook-form the way the site does it. */
const ContactForm = ({ onSubmit }: { onSubmit: (data: unknown) => void }) => {
	const {
		register,
		handleSubmit,
		formState: { errors },
	} = useForm();

	return (
		<Form name="contact" onSubmit={handleSubmit(onSubmit)}>
			<Input
				id="name"
				name="name"
				label="Name"
				type="text"
				placeholder="Ada Lovelace"
				register={register}
				errors={errors}
				validationSchema={{ required: 'Name is required' }}
			/>
			<Input
				id="email"
				name="email"
				label="Email"
				type="email"
				placeholder="adoring@fan.com"
				register={register}
				errors={errors}
				validationSchema={{ required: 'Email is required' }}
			/>
			<TextArea
				id="message"
				name="message"
				label="Message"
				placeholder="Say hello"
				register={register}
				errors={errors}
				validationSchema={{
					required: 'Message is required',
					minLength: { value: 10, message: 'At least 10 characters, please' },
				}}
			/>
			<Honeypot register={register} />
			<Button type="submit">Send message</Button>
		</Form>
	);
};

export const Contact: Story = {
	render: (args) => <ContactForm onSubmit={args.onSubmit ?? (() => {})} />,
};

const ControlledInput = () => {
	const [value, setValue] = useState('');
	return (
		<Input
			id="password"
			name="password"
			label="Access code"
			type="password"
			placeholder="Enter access code"
			value={value}
			onChange={(e) => setValue(e.target.value)}
		/>
	);
};

export const ControlledInputField: Story = {
	name: 'Input (controlled)',
	render: () => <ControlledInput />,
};

export const InputWithError: Story = {
	name: 'Input with error',
	render: () => (
		<Input
			id="email-error"
			name="email"
			label="Email"
			type="email"
			errors={{ email: { type: 'required', message: 'Email is required' } }}
		/>
	),
};

export const Disabled: Story = {
	render: () => (
		<Form>
			<Input name="email" label="Email" placeholder="adoring@fan.com" disabled />
			<TextArea name="message" label="Message" placeholder="Say hello" disabled />
		</Form>
	),
};

export const LabelAndFieldError: Story = {
	name: 'Label and field error',
	render: () => (
		<div>
			<Label htmlFor="example">A field label</Label>
			<FieldError id="example-error">A validation message</FieldError>
		</div>
	),
};
