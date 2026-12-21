import type { Meta, StoryObj } from '@storybook/nextjs-vite';
import { CodeBlock } from './CodeBlock';

const meta = {
	title: 'Content blocks/Code block',
	component: CodeBlock,
	args: {
		language: 'tsx',
		code: `import { Button } from 'components/button';

export const Cta = () => (
	<Button variant="primary" href="/contact">
		Get in touch
	</Button>
);`,
	},
} satisfies Meta<typeof CodeBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithDescription: Story = {
	args: { description: 'The call to action on the homepage.' },
};

export const NoLineNumbers: Story = {
	args: { showLineNumbers: false },
};

export const Css: Story = {
	args: {
		language: 'css',
		startingLineNumber: 12,
		code: `.button {
	background: var(--color-semantic-background-primary);
	color: var(--color-semantic-text-inverse);
}`,
	},
};
