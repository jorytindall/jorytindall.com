---
'web': patch
---

Component cleanup, part 2: typography. Fix paragraphs rendering at the wrong size and colour:
`Body.module.css` defined `.primary` and `.secondary` twice (size and colour), so CSS Modules
merged them and every `type="primary"` paragraph with the default colour rendered at the
secondary size, and `color="primary"` was ignored. Colour classes are now prefixed.
`Paragraph` takes `variant` instead of `type`; `InlineLink` takes `isInternal` instead of
`type` and adds `rel="noopener noreferrer"` to new-tab links; `Headline` renders its tag
directly and gives `tag="p"` a real size. Removes the unused, broken `typography/Text`.
