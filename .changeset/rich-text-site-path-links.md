---
'admin': minor
'web': minor
---

Rich text can link to site paths that have no Sanity document (such as `/resume`) through a
new "Site Path" annotation, `customInternalLink`, validated as a site-relative path.

Fixes internal links in rich text, which rendered as `href="[object Object]"` in a new tab:
queries now resolve `internalLink` references through a shared GROQ fragment, and the link
renders same-tab, or as plain text when its target is unpublished. External `link`
annotations now render with the site's link styles, also in the same tab.
