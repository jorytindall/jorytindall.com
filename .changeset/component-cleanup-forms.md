---
'web': patch
---

Component cleanup, part 4: forms. `Input` and `TextArea` show any validation message, so the
contact and newsletter forms now display "invalid email" errors that were silently dropped
(only `required` and `minLength` were rendered). Errors are linked to their field with
`aria-describedby` and announced. `TextArea` takes `register` (it was misspelled
`regsiter`) and no longer crashes without it. The form error component is `FieldError`
rather than `Error`, which shadowed the global.
