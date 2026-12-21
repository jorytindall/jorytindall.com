import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { tracks } from 'stories/fixtures';
import { Playlist } from './playlist';

// Live recordings from the public Sanity dataset, streamed from cdn.sanity.io.
const meta = {
	title: 'Content blocks/Playlist',
	component: Playlist,
	args: { tracks: tracks as never },
} satisfies Meta<typeof Playlist>;

export default meta;
type Story = StoryObj<typeof meta>;

export const MultipleTracks: Story = {};

export const SingleTrack: Story = {
	name: 'Single track (no skip controls)',
	args: { tracks: tracks.slice(0, 1) as never },
};
