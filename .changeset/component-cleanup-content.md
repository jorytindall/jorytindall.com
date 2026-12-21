---
'web': patch
---

Component cleanup, part 5: content blocks. Type and test Banner, Blockquote, Callout,
Features, Results, Impact, FigmaEmbed, Gallery, FullWidthImage, Video, Person, Avatar,
PageTitle, EventList, BlogTitle, ListItem and Icon. Fixes: the banner no longer throws without
a link (it shows unlinked) and its internal links are absolute; callouts render their
subheadline; result metrics are no longer extra `h1`s and their arrows are labelled; `Icon`'s
`name` is a real union of icon names; code blocks use the mono font token. `Blockquote` takes
children; `ResultsItem` takes `direction`; `Avatar` takes `size`.
