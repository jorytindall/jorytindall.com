import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Toaster } from 'react-hot-toast';
import { expect, userEvent, within } from 'storybook/test';
import { subscribeToNewsletter } from 'actions/newsletter-subscription';
import { NewsletterSubscriptionForm } from './NewsletterSubscriptionForm';

// subscribeToNewsletter is the mock in src/actions/__mocks__/: nothing reaches Resend.
const meta = {
	title: 'Sections/Newsletter subscription',
	component: NewsletterSubscriptionForm,
	decorators: [
		(Story) => (
			<>
				<Toaster />
				<Story />
			</>
		),
	],
} satisfies Meta<typeof NewsletterSubscriptionForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Subscribed: Story = {
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await userEvent.type(canvas.getByLabelText('Email'), 'adoring@fan.com');
		await userEvent.click(canvas.getByRole('button', { name: 'Subscribe' }));
		await expect(subscribeToNewsletter).toHaveBeenCalledWith({ email: 'adoring@fan.com' });
	},
};

export const MissingEmail: Story = {
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await userEvent.click(canvas.getByRole('button', { name: 'Subscribe' }));
		await expect(subscribeToNewsletter).not.toHaveBeenCalled();
	},
};
