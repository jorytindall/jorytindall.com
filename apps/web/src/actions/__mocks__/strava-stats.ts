// Storybook mock, registered with sb.mock in .storybook/preview.tsx.
import { fn } from 'storybook/test';
import type { StravaDisplayStats } from 'lib/strava/types';

export const stravaStatsFixture: StravaDisplayStats = {
	ytdMiles: 612,
	ytdRuns: 118,
	ytdTimeSeconds: 342_000,
	ytdElevationFeet: 24_180,
	allTimeMiles: 3_904,
	allTimeRuns: 801,
};

export const getStravaStats = fn(
	async (): Promise<StravaDisplayStats> => stravaStatsFixture,
).mockName('getStravaStats');
