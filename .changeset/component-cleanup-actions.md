---
'web': patch
---

Component cleanup, part 1: add component tests (Vitest `components` project with jsdom and
Testing Library), and tidy the action components. `Badge` takes `variant` and `children`
instead of `type` and `text`; `TextArrow` takes `variant` (`primary` | `neutral` | `inverse`)
instead of `style`, and its arrow follows the variant colour; `Button` defaults to
`type="button"` and takes `target`/`rel`; `DownloadButton` takes `assetRef` and children and
renders nothing for an unresolvable asset. `getClasses` now drops every falsy value.
