import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { images } from 'stories/fixtures';
import { Person } from './index';

const meta = {
	title: 'Sections/Person',
	component: Person,
	args: {
		name: 'Jory Tindall',
		instrument: 'Saxophone',
		image: images.personJory as never,
	},
} satisfies Meta<typeof Person>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Bandmate: Story = {
	args: { name: 'Jun Iida', instrument: 'Trumpet', image: images.personJun as never },
};
