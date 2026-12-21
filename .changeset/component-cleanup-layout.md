---
'web': patch
---

Component cleanup, part 3: layout. Type and test the layout primitives. `GridItem` accepts
column `'3'` (its type listed `'2'` twice) and no longer claims to take `Container` props it
silently ignored. `CenteredWrapper`'s `semanticElement` defaults to `div`. Removes the
unused `Layout` component.
