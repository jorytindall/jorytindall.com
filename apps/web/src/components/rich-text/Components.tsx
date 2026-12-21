import { Headline, Paragraph, Code, List, Item } from 'components/typography';
import { Blockquote } from 'components/blockquote';
import { CodeBlock } from 'components/code';
import { Playlist } from 'components/audio';
import { Video } from 'components/video';
import { DownloadButton } from 'components/button';
import { Callout } from 'components/callout';
import { RichText } from './RichText';
import { RichTextImage } from './RichTextImage';
import { linkMarks } from './marks';

import s from './RichText.module.css';

interface BlockProps {
	children?: React.ReactNode;
}

interface MarkProps {
	children?: React.ReactNode;
	value?: any;
}

interface TypeProps {
	value?: any;
}

export const Components = {
	block: {
		h1: ({ children }: BlockProps) => <Headline tag="h1">{children}</Headline>,
		h2: ({ children }: BlockProps) => <Headline tag="h2">{children}</Headline>,
		h3: ({ children }: BlockProps) => <Headline tag="h3">{children}</Headline>,
		h4: ({ children }: BlockProps) => <Headline tag="h4">{children}</Headline>,
		h5: ({ children }: BlockProps) => <Headline tag="h5">{children}</Headline>,
		h6: ({ children }: BlockProps) => <Headline tag="h6">{children}</Headline>,
		normal: ({ children }: BlockProps) => <Paragraph variant="secondary">{children}</Paragraph>,
		blockquote: ({ children }: BlockProps) => <Blockquote>{children}</Blockquote>,
	},
	list: {
		bullet: ({ children }: BlockProps) => <List type="ul">{children}</List>,
		number: ({ children }: BlockProps) => <List type="ol">{children}</List>,
	},
	listItem: {
		bullet: ({ children }: BlockProps) => <Item>{children}</Item>,
		number: ({ children }: BlockProps) => <Item>{children}</Item>,
	},
	marks: {
		...linkMarks,
		code: ({ children }: MarkProps) => <Code>{children}</Code>,
	},
	types: {
		codeBlock: ({ value }: TypeProps) => (
			<CodeBlock
				code={value.code.code}
				language={value.language}
				description={value.description}
			/>
		),
		mainImage: ({ value }: TypeProps) => <RichTextImage value={value} />,
		playlist: ({ value }: TypeProps) => <Playlist tracks={value.tracks} />,
		video: ({ value }: TypeProps) => (
			<Video title={value.title} source={value.source} youTubeId={value.youTubeId} />
		),
		fileDownload: ({ value }: TypeProps) => (
			<DownloadButton assetRef={value.file?.asset?._ref} className={s['rich-text-button']}>
				{value.text}
			</DownloadButton>
		),
		calloutBlock: ({ value }: TypeProps) => (
			<Callout headline={value.headline} subtitle={value.subheadline}>
				<RichText value={value.content} />
			</Callout>
		),
	},
};
