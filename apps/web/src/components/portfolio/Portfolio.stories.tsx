import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { images, portfolioProjects } from 'stories/fixtures';
import { PortfolioList } from './PortfolioList';
import { PortfolioTitle } from './PortfolioTitle';
import { ProjectChapters } from './ProjectChapters';

const meta = {
	title: 'Sections/Portfolio',
	component: PortfolioList,
	parameters: { layout: 'fullscreen' },
	args: {
		input: { items: portfolioProjects.map((item) => ({ item })) },
	},
} satisfies Meta<typeof PortfolioList>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithGalleries: Story = {
	name: 'With gallery carousels',
	args: {
		input: {
			items: portfolioProjects.map((item) => ({
				item: { ...item, galleryImages: [images.jove, images.snaps, images.figmaDom] },
			})),
		},
	},
};

export const Title: StoryObj<typeof PortfolioTitle> = {
	name: 'Project title',
	render: () => (
		<PortfolioTitle
			title="Design system rebrand for Jove"
			client="Jove"
			overview="Rebuilding a design system around a new brand, without stopping the product teams that depend on it."
			externalLink="https://www.jove.com"
			types={['Design system', 'Rebrand']}
			roles={['Lead designer', 'Design engineer']}
			tools={['Figma', 'React', 'Style Dictionary']}
			timeline="2023 – 2024"
			image={images.jove}
		/>
	),
};

export const TitleMinimal: StoryObj<typeof PortfolioTitle> = {
	name: 'Project title (required fields only)',
	render: () => (
		<PortfolioTitle
			title="Know what works and why with Creative Insights"
			client="Jove"
			overview="A short overview."
			externalLink=""
		/>
	),
};

export const TitleChapter: StoryObj<typeof PortfolioTitle> = {
	name: 'Project title (chapter of a parent)',
	render: () => (
		<PortfolioTitle
			title="Know what works and why with Creative Insights"
			client="Jove"
			overview="One case study inside a larger engagement."
			externalLink=""
			parentProject={{
				title: 'Design system rebrand for Jove',
				slug: 'design-system-rebrand-for-jove',
			}}
		/>
	),
};

export const Chapters: StoryObj<typeof ProjectChapters> = {
	name: 'Project chapters',
	render: () => (
		<ProjectChapters
			chapters={portfolioProjects.map((project, i) => ({
				_id: `chapter-${i}`,
				title: project.title,
				slug: project.slug.current,
				client: project.client,
				overview: 'A case study within this project.',
				featuredImage: project.featuredImage,
			}))}
		/>
	),
};
