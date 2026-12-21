import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { mocked } from 'storybook/test';
import { getSpotifyStats } from 'actions/spotify-stats';
import { getStravaStats } from 'actions/strava-stats';
import { Headline, Paragraph } from 'components/typography';
import { personalStats } from 'stories/fixtures';
import { PersonalStats } from './PersonalStats';
import { StravaStats } from './strava';
import { SpotifyStats } from './spotify';
import { StatCard } from './shared';

// Strava and Spotify come from the mocks in src/actions/__mocks__/. Stories that need a
// loading or error state override them in beforeEach.
const meta = {
	title: 'Live data/Personal stats',
	component: PersonalStats,
	args: {
		input: {
			_key: personalStats._id,
			title: personalStats.title,
			statSources: personalStats.statSources,
		},
	},
} satisfies Meta<typeof PersonalStats>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const StravaOnly: Story = {
	render: () => <StravaStats input={{ _key: 'strava' }} />,
};

export const StravaAllTime: Story = {
	name: 'Strava with all-time stats',
	render: () => (
		<StravaStats
			input={{ _key: 'strava', visibleStats: { allTimeMiles: true, allTimeRuns: true } }}
		/>
	),
};

export const SpotifyOnly: Story = {
	render: () => <SpotifyStats input={{ _key: 'spotify', title: 'Listening' }} />,
};

export const Loading: Story = {
	beforeEach: () => {
		mocked(getStravaStats).mockReturnValue(new Promise(() => {}));
		mocked(getSpotifyStats).mockReturnValue(new Promise(() => {}));
	},
};

export const Unavailable: Story = {
	name: 'API errors',
	beforeEach: () => {
		mocked(getStravaStats).mockRejectedValue(new Error('Strava is down'));
		mocked(getSpotifyStats).mockResolvedValue({
			topArtists: [],
			topGenres: [],
			recentlyPlayed: [],
			error: 'Spotify is down',
		});
	},
};

export const Card: StoryObj<typeof StatCard> = {
	name: 'Stat card',
	render: () => (
		<div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
			<StatCard>
				<Headline tag="p" size="h4" collapse>
					612
				</Headline>
				<Paragraph collapse>Vertical, primary</Paragraph>
			</StatCard>
			<StatCard orientation="horizontal" variant="secondary" padding="small">
				<Paragraph collapse>Horizontal, secondary, small padding</Paragraph>
			</StatCard>
		</div>
	),
};
