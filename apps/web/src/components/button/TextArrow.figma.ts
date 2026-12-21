// url=https://www.figma.com/design/bh20MATal2g0XRfQVYFZV9/Jory-Tindall?node-id=1479-968
// source=https://github.com/jorytindall/jorytindall.com/blob/main/apps/web/src/components/button/TextArrow.tsx
// component=TextArrow
import figma from 'figma';

const instance = figma.selectedInstance;

const variant = instance.getEnum('variant', {
	primary: 'primary',
	neutral: 'neutral',
	inverse: 'inverse',
});
const text = instance.findText('Text');
const label = text.type === 'TEXT' ? text.textContent : 'Read more';

export default {
	example: figma.code`<TextArrow href="#" variant="${variant}">${label}</TextArrow>`,
	imports: ["import { TextArrow } from 'components/button';"],
	id: 'text-arrow',
	metadata: { nestable: true },
};
