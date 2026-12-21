---
'web': patch
---

Component cleanup, part 6: bento, portfolio and carousel. `BentoItem` becomes a link whenever
it has an `href` (`isInteractive` is gone), takes `image` as `{ src, alt }` like `images`,
defaults `size` and `padding` to medium, and `background="light"` now applies its style
(it mapped to no class). Portfolio and music cards link absolutely, and a portfolio list no
longer crashes on a reference to an unpublished project. The carousel accepts a single child
and uses carousel/slide semantics instead of a tab list with no tab panels. Removes the
unused `PortfolioListItem` and `HeroImage`.
