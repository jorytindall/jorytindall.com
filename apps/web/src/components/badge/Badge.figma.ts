// url=https://www.figma.com/design/bh20MATal2g0XRfQVYFZV9/Jory-Tindall?node-id=1491-758
// source=https://github.com/jorytindall/jorytindall.com/blob/main/apps/web/src/components/badge/index.tsx
// component=Badge
import figma from 'figma';

const instance = figma.selectedInstance;

const variant = instance.getEnum('variant', {
	primary: 'primary',
	secondary: 'secondary',
	tertiary: 'tertiary',
	inverse: 'inverse',
});
const appearance = instance.getEnum('appearance', {
	filled: 'filled',
	outlined: 'outlined',
});
// The code picks filled for inverse and outlined otherwise, so only state it when it differs.
const defaultAppearance = variant === 'inverse' ? 'filled' : 'outlined';
const text = instance.findText('Badge');
const label = text.type === 'TEXT' ? text.textContent : 'Badge';

export default {
	example: figma.code`<Badge variant="${variant}"${appearance !== defaultAppearance ? figma.code` appearance="${appearance}"` : ''}>${label}</Badge>`,
	imports: ["import { Badge } from 'components/badge';"],
	id: 'badge',
	metadata: { nestable: true },
};
