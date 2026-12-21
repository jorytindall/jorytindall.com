import { RichText } from 'components/rich-text';
import { RichTextWrapper, GridWrapper, GridItem, Container } from 'components/layout';
import { Features } from 'components/features';
import { Gallery, FullWidthImage } from 'components/gallery';
import { PortfolioList } from 'components/portfolio';
import { Results } from 'components/results';
import { Impact } from 'components/impact';
import { FigmaEmbed } from 'components/figma-embed';
import { PersonalStats } from 'components/personal-stats';
import { StravaStats } from 'components/personal-stats/strava';
import { Tabs, TabsList, TabsTrigger, TabsContent } from 'components/tabs';
import type { FeaturesProps } from 'components/features';
import type { FullWidthImageProps, GalleryProps } from 'components/gallery';
import type { PortfolioListProps } from 'components/portfolio';
import type { ResultsProps } from 'components/results';
import type { ImpactProps } from 'components/impact';
import type { FigmaEmbedProps } from 'components/figma-embed';
import type { PersonalStatsInput, StravaStatsInput } from 'components/personal-stats/types';
import type { PortableTextValue } from 'types/sanity';

type Keyed<T extends string, Input> = Input & { _type: T; _key: string };

export interface TabsModule {
	_type: 'tabs';
	_key: string;
	tabs?: { _key: string; label?: string; content?: { content?: PortableTextValue }[] }[];
}

/**
 * Every `moduleContent` member the site renders. Add a member here, and its case
 * below, when a module type is added to `moduleContent` in apps/admin.
 */
export type Module =
	| { _type: 'richText'; _key: string; content?: PortableTextValue }
	| Keyed<'fullWidthImage', FullWidthImageProps['input']>
	| Keyed<'gallery', GalleryProps['input']>
	| Keyed<'portfolioList', PortfolioListProps['input']>
	| Keyed<'results', ResultsProps['input']>
	| Keyed<'impactBlock', ImpactProps['input']>
	| Keyed<'figmaEmbed', FigmaEmbedProps['input']>
	| Keyed<'features', FeaturesProps['input']>
	| Keyed<'stravaStats', StravaStatsInput>
	| Keyed<'personalStats', PersonalStatsInput>
	| TabsModule;

export interface ModuleRendererProps {
	modules?: Module[] | null;
}

const TabsBlock = ({ module: m }: { module: TabsModule }) => {
	const tabs = m.tabs ?? [];
	if (tabs.length === 0) {
		return null;
	}

	return (
		<GridItem gridColumn="1" gridSpan="3" className="max-width--x-large">
			<Tabs defaultValue={tabs[0]._key}>
				<TabsList>
					{tabs.map((tab) => (
						<TabsTrigger key={tab._key} value={tab._key}>
							{tab.label}
						</TabsTrigger>
					))}
				</TabsList>
				{tabs.map((tab) => {
					const content = tab.content?.[0]?.content;
					return (
						<TabsContent key={tab._key} value={tab._key}>
							<Container semanticElement="div">
								{content && <RichText value={content} />}
							</Container>
						</TabsContent>
					);
				})}
			</Tabs>
		</GridItem>
	);
};

export const ModuleRenderer = ({ modules }: ModuleRendererProps) => {
	const getModule = (modules ?? []).map((m) => {
		switch (m._type) {
			case 'richText':
				return (
					<RichTextWrapper key={m._key}>
						<RichText value={m.content} />
					</RichTextWrapper>
				);
			case 'fullWidthImage':
				return <FullWidthImage input={m} key={m._key} />;
			case 'gallery':
				return <Gallery input={m} key={m._key} />;
			case 'portfolioList':
				return <PortfolioList input={m} key={m._key} />;
			case 'results':
				return <Results input={m} key={m._key} />;
			case 'impactBlock':
				return <Impact input={m} key={m._key} />;
			case 'figmaEmbed':
				return <FigmaEmbed input={m} key={m._key} />;
			case 'features':
				return <Features input={m} key={m._key} />;
			case 'stravaStats':
				return <StravaStats input={m} key={m._key} />;
			case 'personalStats':
				return <PersonalStats input={m} key={m._key} />;
			case 'tabs':
				return <TabsBlock module={m} key={m._key} />;
			default:
				/*
				 * A _type with no case here renders as nothing at all — no error,
				 * no warning, just a missing section. That is how `mainImage`,
				 * `form`, `brandLogoBlock` and `impactBlock` sat unrendered in the
				 * Studio for months. Fail loudly in development so the next one is
				 * caught immediately; in production, drop the single module rather
				 * than take the whole page down with it.
				 */
				if (process.env.NODE_ENV !== 'production') {
					throw new Error(
						`ModuleRenderer: no case for module _type "${(m as { _type: string })._type}". Add one here, or remove the type from moduleContent in apps/admin.`,
					);
				}
				return null;
		}
	});

	return <GridWrapper>{getModule}</GridWrapper>;
};
