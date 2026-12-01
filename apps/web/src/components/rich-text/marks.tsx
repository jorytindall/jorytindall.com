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
	// `{ href }` — an absolute URL. Opens in a new tab.
	link: ({ value, children }: MarkProps) =>
		value?.href ? (
			<InlineLink type="external" href={value.href} rel="noopener noreferrer">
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
			<InlineLink type="internal" href={href}>
				{children}
			</InlineLink>
		) : (
			<>{children}</>
		);
	},
	// `{ path }` — a site path with no Sanity document, e.g. /resume.
	customInternalLink: ({ value, children }: MarkProps) =>
		value?.path ? (
			<InlineLink type="internal" href={value.path}>
				{children}
			</InlineLink>
		) : (
			<>{children}</>
		),
};
