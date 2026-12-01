/*
 * Shared GROQ projections for Portable Text.
 *
 * An `internalLink` annotation stores only a `reference` (`{ _ref }`), which the
 * renderer cannot turn into a URL. Every query that returns `richText.content` must
 * project it through `RICH_TEXT_ITEM` so the annotation carries a resolved `target`
 * (`{ _type, slug }`). A query that skips this renders those links as plain text.
 *
 * Usage: `content[]${RICH_TEXT_ITEM}`.
 */
export const RICH_TEXT_ITEM = `{
    ...,
    _type == "block" => {
        markDefs[] {
            ...,
            _type == "internalLink" => {
                "target": reference-> { _type, "slug": slug.current }
            }
        }
    }
}`;

/**
 * Projection for a `moduleContent` array: resolves rich-text links inside `richText`
 * and `tabs` modules, and dereferences list `items` as before.
 */
export const MODULE_CONTENT = `{
    ...,
    _type == "richText" => {
        content[]${RICH_TEXT_ITEM}
    },
    _type == "tabs" => {
        tabs[] {
            ...,
            content[] {
                ...,
                content[]${RICH_TEXT_ITEM}
            }
        }
    },
    items[] {
        item-> {
            ...,
            galleryImages[] {
                alternativeText,
                caption,
                asset
            }
        }
    }
}`;
