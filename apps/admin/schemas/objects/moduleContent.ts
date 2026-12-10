import { defineType } from 'sanity';

export default defineType({
	name: `moduleContent`,
	title: `Module Content`,
	type: `array`,
	of: [
		{ type: `gallery` },
		{ type: `fullWidthImage` },
		{ type: `richText` },
		{ type: `portfolioList` },
		{ type: `results` },
		{ type: `impactBlock` },
		{ type: `figmaEmbed` },
		{ type: `features` },
		{ type: `tabs` },
		{ type: `stravaStats` },
		{ type: `personalStats` },
	],
});
