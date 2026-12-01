export function linkResolver(parent, slug) {
	switch (parent) {
		case 'page':
			return `${slug}`;
		case 'post':
			return `blog/${slug}`;
		case 'portfolioProject':
			return `portfolio/${slug}`;
		case 'portfolio':
			return `portfolio/${slug}`;
		case 'event':
			return `events/${slug}`;
		case 'musicProject':
			return `music/${slug}`;
		case 'music':
			return `music/${slug}`;
		case 'landingPage':
			return `p/${slug}`;
		case 'speaking':
			return `speaking/${slug}`;
		case 'pressKit':
			return `press-kit/${slug}`;
		default:
			return `${slug}`;
	}
}

/** Document types that have no route on the site, so cannot be linked to. */
const UNROUTABLE_TYPES = new Set(['person']);

/**
 * Absolute href for a resolved Sanity reference, or `null` when there is nothing to
 * link to — an unpublished or deleted target (GROQ resolves it to null), a document
 * without a slug, or a type with no route.
 */
export function internalHref(target?: { _type?: string; slug?: string | null } | null) {
	if (!target?._type) return null;
	if (target._type === 'homePage') return '/';
	if (UNROUTABLE_TYPES.has(target._type) || !target.slug) return null;
	return `/${linkResolver(target._type, target.slug)}`;
}
