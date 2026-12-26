---
'web': patch
---

Medium Bento cards sit two to a row from 768px to 999px, as intended, instead of full width. A typo
in the media query had kept that rule from applying. The case study info card, which has nothing
beside it, stays full width there.
