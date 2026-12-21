// Storybook mock, registered with sb.mock in .storybook/preview.tsx. Never reaches Resend.
import { fn } from 'storybook/test';

export const subscribeToNewsletter = fn(async (_data: { email: string }) => {}).mockName(
	'subscribeToNewsletter',
);
