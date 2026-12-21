import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { Headline, Paragraph } from 'components/typography';
import { RichText } from 'components/rich-text';
import { richText } from 'stories/fixtures';
import { Container } from './Container';
import { CenteredWrapper } from './CenteredWrapper';
import { GridWrapper } from './GridWrapper';
import { GridItem } from './GridItem';
import { RichTextWrapper } from './RichTextWrapper';
import { Main } from './Main';

const Box = ({ label }: { label: string }) => (
	<div
		style={{
			padding: 16,
			border: '1px dashed var(--color-semantic-border-primary, currentColor)',
		}}
	>
		{label}
	</div>
);

const meta = {
	title: 'Layout/Layout',
	component: Container,
	args: {
		density: 'default',
		semanticElement: 'div',
		isFlex: true,
		flexDirection: 'row',
		gap: 'default',
		children: (
			<>
				<Box label="One" />
				<Box label="Two" />
				<Box label="Three" />
			</>
		),
	},
	argTypes: {
		density: {
			control: 'inline-radio',
			options: ['default', 'spacious', 'packed', 'collapse'],
		},
		flexDirection: { control: 'inline-radio', options: [undefined, 'row', 'column'] },
		semanticElement: { control: 'select', options: ['div', 'section', 'article', 'aside'] },
		justify: {
			control: 'select',
			options: [
				undefined,
				'normal',
				'flex-start',
				'center',
				'flex-end',
				'space-between',
				'space-around',
			],
		},
		align: {
			control: 'select',
			options: [undefined, 'normal', 'flex-start', 'center', 'flex-end'],
		},
		gap: {
			control: 'select',
			options: [undefined, 'small', 'default', 'large', 'extra-large'],
		},
		textAlign: { control: 'inline-radio', options: [undefined, 'left', 'center', 'right'] },
	},
} satisfies Meta<typeof Container>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const Column: Story = {
	args: { flexDirection: 'column', gap: 'small' },
};

export const Densities: Story = {
	render: (args) => (
		<>
			{(['spacious', 'default', 'packed', 'collapse'] as const).map((density) => (
				<Container key={density} {...args} density={density} isFlex={false}>
					<Box label={`density: ${density}`} />
				</Container>
			))}
		</>
	),
};

export const Centered: Story = {
	name: 'Centered wrapper',
	render: () => (
		<CenteredWrapper semanticElement="section">
			<Headline tag="h2" collapse>
				Centered wrapper
			</Headline>
			<Paragraph collapse>Content centred on the page, as on the listing pages.</Paragraph>
		</CenteredWrapper>
	),
};

export const Grid: Story = {
	name: 'Grid wrapper and items',
	parameters: { layout: 'fullscreen' },
	render: () => (
		<GridWrapper>
			<GridItem>
				<Box label="Default: the centre column" />
			</GridItem>
			<GridItem gridColumn="1" gridSpan="3">
				<Box label="gridColumn 1, gridSpan 3: full width" />
			</GridItem>
		</GridWrapper>
	),
};

export const RichTextColumn: Story = {
	name: 'Rich text wrapper',
	parameters: { layout: 'fullscreen' },
	render: () => (
		<GridWrapper>
			<RichTextWrapper>
				<RichText value={richText.paragraph} />
			</RichTextWrapper>
		</GridWrapper>
	),
};

export const MainElement: Story = {
	name: 'Main',
	parameters: { layout: 'fullscreen' },
	render: () => (
		<Main>
			<Box label="The page's <main> element" />
		</Main>
	),
};
