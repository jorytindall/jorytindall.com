import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { toJsonResume } from 'lib/resume';
import { designEngineer } from 'lib/resume/__fixtures__/designEngineer';
import { Resume } from './Resume';

// The same fixture the résumé unit tests use, through the same mapper the page uses.
const meta = {
	title: 'Sections/Resume',
	component: Resume,
	args: { resume: toJsonResume(designEngineer) },
} satisfies Meta<typeof Resume>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
