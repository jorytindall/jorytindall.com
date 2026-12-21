import { InlineLink } from 'components/typography';
import { internalHref } from 'utils/linkResolver';

interface MarkProps {
	children?: React.ReactNode;
	value?: any;
}

/*
 * Mark names must match the annotation names in
 * apps/admin/schemas/objects/richText.ts — an unmatched name falls back to
 * @portabletext/react's default renderer, or to bare text.
 */
export const linkMarks = {
	// `{ href }` — an absolute URL. Opens in the same tab, like every rich-text link.
	link: ({ value, children }: MarkProps) =>
		value?.href ? (
			<InlineLink href={value.href} target="_self">
				{children}
			</InlineLink>
		) : (
			<>{children}</>
		),
	// `{ reference, target }` — `target` is resolved by RICH_TEXT_ITEM in
	// lib/queries/fragments.ts. Unresolvable targets render as plain text.
	internalLink: ({ value, children }: MarkProps) => {
		const href = internalHref(value?.target);
		return href ? (
			<InlineLink isInternal href={href}>
				{children}
			</InlineLink>
		) : (
			<>{children}</>
		);
	},
	// `{ path }` — a site path with no Sanity document, e.g. /resume.
	customInternalLink: ({ value, children }: MarkProps) =>
		value?.path ? (
			<InlineLink isInternal href={value.path}>
				{children}
			</InlineLink>
		) : (
			<>{children}</>
		),
};
