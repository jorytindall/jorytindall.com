// url=https://www.figma.com/design/bh20MATal2g0XRfQVYFZV9/Jory-Tindall?node-id=1492-762
// source=https://github.com/jorytindall/jorytindall.com/blob/main/apps/web/src/components/button/Button.tsx
// component=Button
import figma from 'figma';

const instance = figma.selectedInstance;

const variant = instance.getEnum('variant', {
	primary: 'primary',
	secondary: 'secondary',
	inverse: 'inverse',
});
// Figma's "none" means the Button gets no icon prop at all.
const iconPosition = instance.getEnum('iconPosition', {
	none: undefined,
	leading: 'leading',
	trailing: 'trailing',
	only: 'only',
});
const text = instance.findText('Call to action');
// Icon-only buttons have no visible text, but children is still the accessible label.
const label = text.type === 'TEXT' ? text.textContent : 'Label';

let iconCode;
if (iconPosition) {
	const icon = instance.getInstanceSwap('icon');
	if (icon && icon.type === 'INSTANCE') {
		iconCode = icon.executeTemplate().example;
	}
}

export default {
	example: figma.code`<Button
	variant="${variant}"${
		iconCode
			? figma.code`
	icon={${iconCode}}`
			: ''
	}${
		iconPosition && iconPosition !== 'leading'
			? figma.code`
	iconPosition="${iconPosition}"`
			: ''
	}
>
	${label}
</Button>`,
	imports: ["import { Button } from 'components/button';"],
	id: 'button',
	metadata: { nestable: true },
};
