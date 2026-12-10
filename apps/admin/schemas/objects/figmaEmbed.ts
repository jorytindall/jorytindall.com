import { FiFigma } from 'react-icons/fi';
import { defineType } from 'sanity';

export default defineType({
	name: `figmaEmbed`,
	title: `Figma Embed`,
	type: `object`,
	description: `Embed a file or prototype from Figma.`,
	icon: FiFigma,
	fields: [
		{
			name: `title`,
			title: `Title`,
			type: `string`,
		},
		{
			name: `description`,
			title: `Description`,
			type: `string`,
		},
		{
			name: `figmaUrl`,
			title: `Figma URL`,
			type: `url`,
			description: `Enter the 'Share' URL from within Figma. Ensure the link is available to users outside of the Figma organization.`,
			validation: (Rule) =>
				Rule.required()
					.uri({ scheme: [`https`] })
					.custom((value) => {
						if (!value) return true;
						try {
							const host = new URL(String(value)).hostname.toLowerCase();
							return host === `figma.com` || host.endsWith(`.figma.com`)
								? true
								: `Use a figma.com link — anything else will not render on the site.`;
						} catch {
							return `Enter a full Figma URL.`;
						}
					}),
		},
	],
});
