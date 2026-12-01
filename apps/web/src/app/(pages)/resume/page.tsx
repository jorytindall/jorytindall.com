import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { Button, ButtonGroup } from 'components/button';
import { CenteredWrapper } from 'components/layout';
import { PageTitle } from 'components/page-title';
import { Resume } from 'components/resume';
import { InlineLink, Paragraph } from 'components/typography';
import { displayUrl } from 'lib/resume/format';
import { getResumeJson, getResumeVariants } from 'lib/resume/server';

// The data is cached under the `resume` tag, which the Sanity webhook expires on publish.
// This is the fallback refresh if the webhook never fires.
export const revalidate = 86400;

export async function generateMetadata(): Promise<Metadata> {
	const loaded = await getResumeJson(null);
	if (!loaded) return { title: 'Résumé' };
	const { basics } = loaded.json;
	return {
		title: 'Résumé',
		description: basics.summary ?? `${basics.name}, ${basics.label}`,
		alternates: {
			canonical: '/resume',
			types: { 'application/pdf': '/resume.pdf', 'application/json': '/resume.json' },
		},
		openGraph: { type: 'profile' },
	};
}

export default async function ResumePage() {
	const [loaded, variants] = await Promise.all([getResumeJson(null), getResumeVariants()]);
	if (!loaded) notFound();

	const { basics } = loaded.json;
	const location = [basics.location?.city, basics.location?.region].filter(Boolean).join(', ');
	const others = variants.filter((variant) => variant.slug !== loaded.slug);

	return (
		<>
			<PageTitle title="📃 Résumé" megaTitle={basics.label ?? basics.name} />
			<CenteredWrapper semanticElement="section">
				<ButtonGroup>
					<Button href="/resume.pdf?download=1" isDownload>
						Download PDF
					</Button>
					<Button href="/resume.json" variant="secondary">
						JSON Resume
					</Button>
				</ButtonGroup>
				<Paragraph type="secondary" collapse>
					{[
						location,
						basics.email && (
							<InlineLink
								type="external"
								href={`mailto:${basics.email}`}
								target="_self"
							>
								{basics.email}
							</InlineLink>
						),
						basics.url && (
							<InlineLink type="internal" href="/">
								{displayUrl(basics.url)}
							</InlineLink>
						),
					]
						.filter(Boolean)
						.map((item, i) => (
							<span key={i}>
								{i > 0 && ' · '}
								{item}
							</span>
						))}
				</Paragraph>
				{others.length > 0 && (
					<Paragraph type="secondary" collapse>
						Also available as:{' '}
						{others.map((variant, i) => (
							<span key={variant.slug}>
								{i > 0 && ', '}
								{variant.title} (
								<InlineLink
									type="external"
									href={`/resume/${variant.slug}.pdf`}
									target="_self"
								>
									PDF
								</InlineLink>
								{' · '}
								<InlineLink
									type="external"
									href={`/resume/${variant.slug}.json`}
									target="_self"
								>
									JSON
								</InlineLink>
								)
							</span>
						))}
					</Paragraph>
				)}
				<Resume resume={loaded.json} />
			</CenteredWrapper>
		</>
	);
}
