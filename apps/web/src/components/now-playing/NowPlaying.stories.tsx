import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { mocked } from 'storybook/test';
import { getNowPlaying } from 'actions/spotify-now-playing';
import { NowPlaying } from './NowPlaying';

// getNowPlaying is the mock in src/actions/__mocks__/; each story sets what it returns.
const meta = {
	title: 'Live data/Now playing',
	component: NowPlaying,
} satisfies Meta<typeof NowPlaying>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playing: Story = {};

export const LongTitle: Story = {
	beforeEach: () => {
		mocked(getNowPlaying).mockResolvedValue({
			isPlaying: true,
			trackName: 'A Love Supreme, Pt. I – Acknowledgement (Live at Antibes)',
			artistName: 'John Coltrane Quartet',
			albumImageUrl: null,
			spotifyUrl: 'https://open.spotify.com',
		});
	},
};

export const NotPlaying: Story = {
	name: 'Not playing (renders nothing)',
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
