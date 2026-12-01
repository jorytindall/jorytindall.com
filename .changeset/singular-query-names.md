---
'web': patch
---

Rename the single-document GROQ query constants to the singular so they match what they return (JT-65): `GET_TALK`, `GET_BLOG_POST`, `GET_PAGE`, `GET_EVENT`, `GET_MUSIC_PROJECT`, `GET_PORTFOLIO_PROJECT`, `GET_LANDING_PAGE` and `GET_RESUME`. `_PATHS`, `GET_ALL_*` and the one-off queries are unchanged. No behaviour change.
