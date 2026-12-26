---
'web': minor
---

Put every icon in the `Icon` component. Icons were split between `Icon`, inline SVGs and
`react-icons`, so Figma had almost nothing to map to. `Icon` now holds all of them, `size`
also takes a CSS length, and the `react-icons` dependency is gone. A generated Code Connect
batch file maps each icon to its `Icon/<name>` component in Figma, and a unit test fails when
an icon exists on one side only.
