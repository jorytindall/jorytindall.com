import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { image } from 'test/fixtures';
import { PortfolioList } from './PortfolioList';
import { PortfolioTitle } from './PortfolioTitle';
import { ProjectChapters } from './ProjectChapters';

describe('PortfolioList', () => {
	it('links each project to its absolute route with its client badge', () => {
		render(
			<PortfolioList
				input={{
					items: [
						{
							item: {
								title: 'Helios',
								slug: { current: 'helios' },
								client: 'HashiCorp',
								featuredImage: image('Helios cover'),
							},
						},
					],
				}}
			/>,
		);
		const link = screen.getByRole('link');
		expect(link).toHaveAttribute('href', '/portfolio/helios');
		expect(within(link).getByText('HashiCorp')).toHaveClass('inverse');
		expect(within(link).getByAltText('Helios cover')).toBeInTheDocument();
	});

	it('skips references that resolved to null instead of crashing', () => {
		render(
			<PortfolioList
				input={{
					items: [{ item: null }, { item: { title: 'A', slug: { current: 'a' } } }],
				}}
			/>,
		);
		expect(screen.getAllByRole('link')).toHaveLength(1);
	});

	it('shows the gallery as a carousel when there is one', () => {
		render(
			<PortfolioList
				input={{
					items: [
						{
							item: {
								title: 'A',
								slug: { current: 'a' },
								featuredImage: image('Featured'),
								galleryImages: [image('G1'), image('G2')],
							},
						},
					],
				}}
			/>,
		);
		expect(screen.queryByAltText('Featured')).not.toBeInTheDocument();
		expect(screen.getByAltText('G2')).toBeInTheDocument();
	});
});

describe('ProjectChapters', () => {
	it('renders nothing without chapters', () => {
		const { container } = render(<ProjectChapters chapters={[]} />);
		expect(container).toBeEmptyDOMElement();
	});

	it('links each chapter absolutely, under the default heading', () => {
		render(
			<ProjectChapters
				chapters={[{ _id: '1', title: 'Tokens', slug: 'tokens', overview: 'How' }]}
			/>,
		);
		expect(
			screen.getByRole('heading', { level: 2, name: 'Case studies in this project' }),
		).toBeInTheDocument();
		expect(screen.getByRole('link')).toHaveAttribute('href', '/portfolio/tokens');
	});
});

describe('PortfolioTitle', () => {
	it('renders the hero, project info groups and featured image', () => {
		render(
			<PortfolioTitle
				title="Helios"
				overview="A design system"
				client="HashiCorp"
				externalLink="https://helios.hashicorp.design"
				roles={['Design lead']}
				tools={['Figma', 'Ember']}
				timeline="2021–2024"
				image={image('Helios hero')}
			/>,
		);
		expect(screen.getByRole('heading', { level: 1, name: 'Helios' })).toBeInTheDocument();
		expect(screen.getByRole('link', { name: /View project/ })).toHaveAttribute(
			'href',
			'https://helios.hashicorp.design',
		);
		expect(screen.getByRole('heading', { name: 'Project role' })).toBeInTheDocument();
		expect(screen.getByRole('heading', { name: 'Project timeline' })).toBeInTheDocument();
		expect(screen.queryByRole('heading', { name: 'Project type' })).not.toBeInTheDocument();
		expect(screen.getByText('Ember')).toHaveClass('primary');
		expect(screen.getByAltText('Helios hero')).toBeInTheDocument();
	});

	it('renders with only a title', () => {
		render(<PortfolioTitle title="Bare" />);
		expect(screen.getByRole('heading', { level: 1, name: 'Bare' })).toBeInTheDocument();
		expect(screen.queryByRole('img')).not.toBeInTheDocument();
	});
});
