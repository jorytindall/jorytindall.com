import { BiText, BiLinkExternal, BiLink, BiLinkAlt } from 'react-icons/bi';
import { defineField, defineType } from 'sanity';

/**
 * A site-relative path: one leading "/", no scheme, no protocol-relative "//"
 * (which a browser would treat as another host), no whitespace.
 */
export function validateSitePath(path: string | undefined): true | string {
	if (!path) return true; // `required()` reports the empty case
	if (!path.startsWith('/')) return 'Start the path with "/", e.g. /resume';
	if (path.startsWith('//')) return 'Use a single leading "/" — "//" points at another site';
	if (/\s/.test(path)) return 'Paths cannot contain spaces';
	return true;
}

export default defineType({
	name: `richText`,
	title: `Rich Text`,
	type: `object`,
	icon: BiText,
	fields: [
		{
			name: `content`,
			type: `array`,
			title: `Content`,
			of: [
				{
					type: `block`,
					title: `Block`,
					styles: [
						{ title: `Normal`, value: `normal` },
						{ title: `H2`, value: `h2` },
						{ title: `H3`, value: `h3` },
						{ title: `H4`, value: `h4` },
						{ title: `H5`, value: `h5` },
						{ title: `H6`, value: `h6` },
						{ title: `Quote`, value: `blockquote` },
					],
					lists: [
						{ title: `Bullet`, value: `bullet` },
						{ title: `Number`, value: `number` },
					],
					marks: {
						decorators: [
							{ title: `Strong`, value: `strong` },
							{ title: `Emphasis`, value: `em` },
							{ title: `Code`, value: `code` },
						],
						annotations: [
							{
								name: `link`,
								type: `object`,
								title: `URL`,
								icon: BiLinkExternal,
								fields: [
									{
										title: `URL`,
										name: `href`,
										type: `url`,
									},
								],
							},
							{
								name: `internalLink`,
								type: `object`,
								title: `Internal Link`,
								icon: BiLink,
								fields: [
									{
										name: `reference`,
										type: `reference`,
										title: `Reference`,
										to: [
											{ type: `page` },
											{ type: `musicProject` },
											{ type: `portfolioProject` },
											{ type: `post` },
											{ type: `person` },
											{ type: `landingPage` },
											{ type: `homePage` },
										],
									},
								],
							},
							{
								name: `customInternalLink`,
								type: `object`,
								title: `Site Path`,
								description: `Link to a path on this site that has no Sanity document, such as /resume.`,
								icon: BiLinkAlt,
								fields: [
									defineField({
										name: `path`,
										type: `string`,
										title: `Path`,
										description: `A site-relative path starting with "/", e.g. /resume or /resume.pdf.`,
										validation: (Rule) =>
											Rule.required().custom(validateSitePath),
									}),
								],
							},
						],
					},
				},
				{ type: `codeBlock` },
				{ type: `mainImage` },
				{ type: 'fileDownload' },
				{ type: `playlist` },
				{ type: `video` },
				{ type: `calloutBlock` },
			],
		},
	],
	preview: {
		select: {
			title: `content`,
			subtitle: `alignment`,
		},
	},
});
