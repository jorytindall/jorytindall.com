---
'web': patch
---

Component cleanup, part 8: tabs, module renderer and rich text. `ModuleRenderer` takes a typed
`Module` union instead of `any`, and a tabs module with no tabs, or a tab with no content, no
longer throws. `Tabs` props drop the unused `isContained` and `icon`, and `onValueChange` is
typed. `RichText` renders nothing for an empty value.
