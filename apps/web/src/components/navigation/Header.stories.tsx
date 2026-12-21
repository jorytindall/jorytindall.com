import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { expect, mocked, userEvent, within } from 'storybook/test';
import { getNowPlaying } from 'actions/spotify-now-playing';
import { headerLinks, personalStats } from 'stories/fixtures';
import { Header } from './header';

/*
 * The whole header: avatar, now playing, theme picker, menu button and the overlay with
 * personal stats. Spotify and Strava come from the mocks in src/actions/__mocks__/.
 * The theme picker talks to next-themes, which Storybook does not provide; use the
 * toolbar's theme switch instead.
 */
const meta = {
	title: 'Sections/Header',
	component: Header,
	parameters: {
		layout: 'fullscreen',
		nextjs: { navigation: { pathname: '/portfolio' } },
	},
	args: { links: headerLinks, personalStats },
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};

export const MenuOpen: Story = {
	play: async ({ canvasElement }) => {
		const canvas = within(canvasElement);
		await userEvent.click(canvas.getByRole('button', { name: 'Toggle navigation menu' }));
		await expect(await canvas.findByRole('link', { name: 'Portfolio' })).toHaveAttribute(
			'aria-current',
			'page',
		);
	},
};

export const NothingPlaying: Story = {
	beforeEach: () => {
		mocked(getNowPlaying).mockResolvedValue({
			isPlaying: false,
			trackName: null,
			artistName: null,
			albumImageUrl: null,
			spotifyUrl: null,
		});
	},
};
