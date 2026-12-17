import { notFound } from 'next/navigation';
import { sanityClient } from 'lib/sanity/config';
import { GET_PORTFOLIO_PROJECT, GET_PORTFOLIO_PROJECT_PATHS } from 'lib/queries';
import { ModuleRenderer } from 'components/module-renderer';
import { PortfolioTitle } from 'components/portfolio/PortfolioTitle';
import { ProjectChapters } from 'components/portfolio/ProjectChapters';
import { PasswordGate } from 'components/password-gate';
import { hasPortfolioAccess } from 'lib/auth/portfolioAccess';

// Revalidate portfolio every minute
export const revalidate = 60;

// Generate Metadata
export async function generateMetadata({ params }) {
	const { slug } = await params;
	const client = sanityClient;
	const portfolioProject = await client.fetch(GET_PORTFOLIO_PROJECT, {
		slug,
	});

	if (!portfolioProject?.title) {
		return { title: 'Portfolio' };
	}

	const { title, overview, shareImageUrl, isPasswordProtected } = portfolioProject;

	// A gated project shows only its title behind the password gate, so its link
	// preview shows only the title too.
	if (isPasswordProtected) {
		return { title };
	}

	const images = shareImageUrl
		? [{ url: `${shareImageUrl}?w=1200&h=630&fit=crop&auto=format`, width: 1200, height: 630 }]
		: undefined;

	const description = overview || undefined;

	// Next replaces a nested `openGraph`/`twitter` object from the root layout rather
	// than merging it, so the root's site-wide fields are repeated here.
	return {
		title,
		description,
		openGraph: {
			type: 'article',
			siteName: 'Jory Tindall',
			locale: 'en_US',
			title,
			description,
			images,
		},
		twitter: {
			card: 'summary_large_image',
			site: '@jorytindall',
			creator: '@jorytindall',
			title,
			description,
			images,
		},
	};
}

// Generate static data
export async function generateStaticParams() {
	const client = sanityClient;
	const slugs = await client.fetch(GET_PORTFOLIO_PROJECT_PATHS);
	return slugs.map((slug) => ({ slug }));
}

export default async function PortfolioProject({ params }) {
	const { slug } = await params;
	const portfolioProject = await sanityClient.fetch(GET_PORTFOLIO_PROJECT, {
		slug,
	});

	// An unresolvable slug would otherwise throw on destructuring below.
	if (!portfolioProject) {
		notFound();
	}

	const {
		title,
		overview,
		timeline,
		types,
		externalLink,
		roles,
		client,
		tools,
		featuredImage,
		moduleContent,
		isPasswordProtected,
		parentProject,
		chapters,
	} = portfolioProject;

	// Check if content is password protected and user has access
	if (isPasswordProtected) {
		const hasAccess = await hasPortfolioAccess();
		if (!hasAccess) {
			return <PasswordGate title={title} />;
		}
	}

	return (
		<>
			{title && (
				<PortfolioTitle
					title={title}
					overview={overview}
					timeline={timeline}
					types={types}
					externalLink={externalLink}
					roles={roles}
					client={client}
					tools={tools}
					parentProject={parentProject}
					image={featuredImage}
				/>
			)}
			{moduleContent && <ModuleRenderer modules={moduleContent} />}
			{chapters?.length > 0 && <ProjectChapters chapters={chapters} />}
		</>
	);
}
