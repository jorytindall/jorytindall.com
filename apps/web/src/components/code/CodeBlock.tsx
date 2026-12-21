'use client';

import { CopyBlock, atomOneDark } from 'react-code-blocks';
import { Paragraph } from 'components/typography';
import styles from './CodeBlock.module.css';

export interface CodeBlockProps {
	code: string;
	description?: string;
	language: string;
	showLineNumbers?: boolean;
	startingLineNumber?: number;
	wrapLines?: boolean;
}

export const CodeBlock = ({
	code,
	description,
	language,
	showLineNumbers = true,
	startingLineNumber = 1,
	wrapLines = false,
}: CodeBlockProps) => {
	// The site's mono token rather than a hard-coded font stack.
	const codeWrapperStyles = {
		fontFamily: 'var(--typography-font-family-mono)',
	};

	return (
		<section className={styles.wrapper}>
			<CopyBlock
				text={code}
				language={language}
				showLineNumbers={showLineNumbers}
				startingLineNumber={startingLineNumber}
				theme={atomOneDark}
				customStyle={codeWrapperStyles}
				wrapLongLines={wrapLines}
				codeBlock
			/>
			{description && (
				<Paragraph variant="secondary" collapse>
					{description}
				</Paragraph>
			)}
		</section>
	);
};
