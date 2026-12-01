---
'web': patch
---

Harden the résumé (JT-64, phase 6): a pdf.js text-extraction test checks the PDF reads whole and in order, as an applicant tracking system would see it, and `pnpm verify` (and so CI) now runs the unit tests. Adds a README on editing the résumé, adding variants and troubleshooting.
