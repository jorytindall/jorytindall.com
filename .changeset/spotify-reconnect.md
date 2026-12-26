---
'web': minor
---

Spotify failures now log the reason, stop retrying rejected credentials, and email an alert. Listening stats still show when only part of the data loads. `pnpm --filter web spotify:auth` gets a new refresh token.
