import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, spyOn, userEvent, within } from 'storybook/test';
import { PasswordGate } from './PasswordGate';

const meta = {
	title: 'Sections/Password gate',
	component: PasswordGate,
	args: { title: 'Design system rebrand for Jove' },
} satisfies Meta<typeof PasswordGate>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** The API answers 401, as it does for a wrong code. fetch is stubbed; nothing leaves the page. */
export const WrongCode: Story = {
	beforeEach: () => {
		spyOn(window, 'fetch').mockResolvedValue(
			new Response(JSON.stringify({ error: 'Invalid password' }), { status: 401 }),
		);
	},
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await userEvent.type(canvas.getByLabelText('Access Code'), 'not-it');
		await userEvent.click(canvas.getByRole('button', { name: 'Access Project' }));
		await expect(await canvas.findByText('Invalid password')).toBeInTheDocument();
	},
};
