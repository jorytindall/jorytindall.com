---
'web': patch
---

Component cleanup, part 7: navigation, audio and personal stats. Type the header, footer,
burger and nav components; the theme picker's system button was announced as "Toggle dark
theme" and now says "Use system theme", with `aria-pressed` on each option; the burger reports
`aria-expanded`. The playlist is typed, labels play/pause, mute, seek and volume, and stops
treating the volume as a string. `StatCard` takes `variant` instead of `style`. The newsletter
form shows an error toast instead of throwing. Removes unused `MetaHead` (a Pages Router
`next/head` wrapper that does nothing in the App Router), `MusicItem`, `Audio`, `TrackList` and
`FeaturedItem`.
