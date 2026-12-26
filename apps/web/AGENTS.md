# apps/web

The main site — [jorytindall.com](https://jorytindall.com). Next.js 16 App Router,
React 19, CSS Modules, content from Sanity. Deployed on Railway as service `Web`.

Read the [repo-wide contract](../../AGENTS.md) first.

```bash
pnpm web:dev                       # :3000 — needs `infisical login`
pnpm --filter web typecheck        # tsc --noEmit
pnpm --filter web lint
pnpm --filter web test             # Vitest unit tests (src/**/*.test.ts); no secrets
pnpm --filter web test:e2e         # Playwright; needs a build and real secrets
pnpm email                         # react-email preview for src/email/
pnpm web:storybook                 # :6006 — component workshop; no secrets
pnpm --filter web build-storybook  # static build to storybook-static/ (gitignored)
```

## Layout

```
src/
  app/
    (pages)/          all routes — (home), [slug], blog, events, music, portfolio,
                      speaking, contact
    api/auth/portfolio/route.ts
    layout.tsx  providers.tsx  template.tsx  robots.ts
    not-found.tsx  error.tsx  global-error.tsx
  actions/            server actions — contact email, newsletter, Spotify, Strava
  components/         34 folder-per-component directories
  lib/
    queries/          GROQ, one file per content type, re-exported from index.ts
    resume/           Sanity résumé → JSON Resume mapper, its types and unit tests
    sanity/config.ts  the client
    auth/             portfolio password gate
    spotify/ strava/  third-party API clients
  email/              react-email templates
  styles/             main.css imports tokens, then abstracts/
  utils/  types/  content/  tests/e2e/
```

## Figma Code Connect

Figma components in the [Jory Tindall file](https://www.figma.com/design/bh20MATal2g0XRfQVYFZV9/Jory-Tindall)
match the code: the same component names, property names and variant values. A component
that has a Figma counterpart gets a parserless template, `<Name>.figma.ts`, next to it.
Never write `.figma.tsx` or use `figma.connect()`. `figma.config.json` holds the include
glob and the `React` label.

The templates are generated, not written by hand. `scripts/figma/generate.ts` reads each
component's `<Name>Props` with the TypeScript compiler and the Figma component properties
stored in `scripts/figma/properties.json`, and maps every prop whose name exists on both
sides. Code-only props (handlers, `className`, `href`, form plumbing) drop out because
Figma has no property for them. Variant values must match in both directions, a prop is
left out of the snippet when it equals the component's default, a `ReactNode` prop maps
to a Figma instance swap, and a `boolean` prop maps to a `true`/`false` variant. Anything that can't be read from the code goes in
`scripts/figma/components.ts`: the Figma node, the text layer used for `children`, Figma
options with no code value (Button's `iconPosition: none`), defaults that depend on another
prop (Badge's `appearance`) and props that only apply while another prop is set.

A Figma slot maps to the `ReactNode` prop of the same name. Three things may exist in Figma
without a code prop: a state listed in `figmaOnlyProps` (Input's `state`: focus comes from the
browser), a boolean named `show <prop>` that hides an optional text prop, and, for a component
that only wraps another mapped one (`wraps`, DownloadButton around Button), the nested
instance its props are read from.

A `children` slot in Figma becomes the element's children. A Figma boolean can stand in for an
object prop (`objectProps`, BentoItem's `image`), and `staticProps` takes `{ expression }` for a
required object such as PersonalStats' `input`. BentoItem's `padding`, `gap` and `isJustified`
are set on its slot in Figma and are not in the snippet: as variants they would make 1,250.

Components whose content is an object or a list (most Sanity modules take one `input`) set
`content` in `components.ts`, handled by `buildContentTemplate.ts`. `items` fills an array
from the instances in a slot, reading each item component marked `content.item`; `values` writes
source for what Figma can't supply, such as an image. Strings are Figma text properties. Fields are checked against the code's types.

```bash
pnpm --filter web figma:sync      # refresh properties.json from Figma (token from Infisical)
pnpm --filter web figma:generate  # rewrite every .figma.ts from props + properties.json
pnpm --filter web figma:parse     # checks every template, no token needed
pnpm --filter web figma:publish   # manual publish; FIGMA_ACCESS_TOKEN comes from Infisical
```

A unit test (`scripts/figma/generate.test.ts`) regenerates every template in memory and
fails when a file is stale or when code and Figma disagree (a variant value on one side
only, a Figma property with no prop). After changing a mapped component's props, run
`figma:generate`; after changing the Figma component, run `figma:sync` and then
`figma:generate`. To map a new component, add it to `components.ts`, then sync and generate.

**Icons.** Every icon is one entry in `src/components/icon/icons.tsx` and one `Icon/<name>`
component in Figma, never a variant set, so Button's icon swap stays one click. They share one
template: `Icon.figma.batch.ts` is the snippet and `Icon.figma.batch.json` the generated list.
To add an icon, add both, republish the Figma library, then run `figma:sync` and
`figma:generate`. The same unit test fails when an icon exists on one side only, apart from
`placeholder`. Emoji and Social in Figma are design-only.

Publishing is automatic: `.github/workflows/figma-code-connect.yml` runs on every push to
`main` that touches a `.figma.ts` or `.figma.batch.*` file or `figma.config.json` (and on demand). It reads
`FIGMA_ACCESS_TOKEN` from the repo's Actions secrets, which Infisical syncs. The token
needs the Code Connect write and File content read scopes, and mappings only attach to
components published from the file's team library (Organization plan).

## Storybook

Storybook 11 with `@storybook/nextjs-vite`, config in `.storybook/`. Stories sit next to the
component as `<Name>.stories.tsx` and need no Sanity data or secrets — pass props or
fixtures, never call `lib/queries`. `preview.tsx` loads `styles/main.css` and toggles
`data-theme` on `<html>` (the same attribute next-themes sets), so the toolbar's theme
switch exercises the real dark tokens. App Router hooks are mocked via
`parameters.nextjs.appDirectory`.

**Titles are one group deep:** `title: '<Group>/<Component>'`, never deeper. The group says
how a component reaches a page; `storySorts` in `main.ts` orders the groups:

| Group            | For                                                                    |
| ---------------- | ---------------------------------------------------------------------- |
| `Foundations`    | type, links, lists, icons                                              |
| `Components`     | small reusable pieces (button, badge, tabs, form)                      |
| `Layout`         | containers and grids                                                   |
| `Content blocks` | what an editor places in Sanity: page modules and rich-text blocks     |
| `Sections`       | larger page pieces wired in code (header, footer, page titles, résumé) |
| `Live data`      | anything that calls Spotify or Strava through a server action          |

A file that shows a family of parts takes the family's name (`'Layout/Layout'`,
`'Sections/Portfolio'`).

Sanity-shaped props come from `src/stories/fixtures.ts`: image and file references to
published, non-gated assets in the public dataset, which `getSanityImageUrl` turns into
cdn.sanity.io URLs without a query. `.storybook/main.ts` sets the public
`NEXT_PUBLIC_SANITY_*` values for this, because `lib/sanity/config.ts` throws at import
without them. Server actions are swapped for `src/actions/__mocks__/` with `sb.mock` in
`preview.tsx`; a story changes their result with `mocked(fn).mockResolvedValue()` in
`beforeEach`. Not in Storybook on purpose: `module-renderer` (a `_type` switch; each case
has its own story) and internal parts that only work inside their parent (playlist
controls, header burger/overlay/theme picker, gallery `Expand`, results arrows).

**Deploy:** its own public Railway service, `Storybook`, separate from `Web`.
`.storybook/deploy/` holds a Dockerfile (repo-root context: installs `web...` only, builds
tokens then Storybook) and a Caddyfile that serves the static build. The service's settings
(Dockerfile path `apps/web/.storybook/deploy/Dockerfile`, watch paths `apps/web/**`,
`packages/tokens/**`) live in Railway, not a `railway.json`: Railway no longer lets new
services use config-as-code.

## Component APIs and tests

Components are the contract Storybook documents and Figma Code Connect maps, so keep their
props predictable:

- **`variant`** picks a visual style (`primary`, `secondary`, `inverse`…). Not `type`, `style`
  or `kind`: `type` collides with the HTML attribute and `style` with React's.
- **`size`** picks a step on a scale. **`children`** carries the content, not a `text` prop.
- Booleans read as `isX` (`isFullWidth`, `isDownload`), except established HTML names
  (`disabled`).
- Export the props interface and any variant union (`ButtonProps`, `ButtonVariant`), give
  every optional prop a default in the signature, and never `any` a prop you can describe.
- `inverse` means "for dark surfaces" everywhere.

Component tests live next to the component as `<Name>.test.tsx` and run in the `components`
Vitest project (jsdom + Testing Library, set up in `vitest.setup.ts`); everything else runs in
the `unit` project under Node. CSS Modules resolve to their unscoped class names in tests, so
`toHaveClass('primary')` checks a variant. Query by role. The project sets a placeholder Sanity
project id, so image and file URLs resolve offline; `src/test/fixtures.ts` has an `image()`
helper with a valid asset reference. When you change a component's props,
update its story in the same PR.

## Imports

`tsconfig.json` maps `"*"` to `"./src/*"`, so bare specifiers are the house style:

```ts
import { Button } from 'components/button';
import { GET_PORTFOLIO_PROJECT } from 'lib/queries';
```

Not relative paths. This used to be `baseUrl: "src"`, which TypeScript 6 deprecates —
`paths` is the replacement and behaves the same.

## The content chain

Content reaches a page in four steps, and **nothing enforces the links between them**:

1. A schema in `apps/admin/schemas/` defines the type and is registered in
   `apps/admin/schemas/index.ts`.
2. A GROQ query in `src/lib/queries/<type>.ts` selects it, by `_type` string.
3. A route under `src/app/(pages)/` calls the query.
4. For anything inside `moduleContent`, `src/components/module-renderer/index.tsx`
   switches on `m._type` and picks the component.

Step 4 is the one that gets forgotten. An unhandled `_type` falls through the switch and
renders nothing — no error, no warning, just a missing section. If content is "not
showing up", check the switch before anything else.

Portable Text marks and blocks are wired separately, in
`src/components/rich-text/Components.tsx` (link marks in `rich-text/marks.tsx`). Mark names
must match the annotation names in `apps/admin/schemas/objects/richText.ts`.

**Every query returning `richText.content` must project it through `RICH_TEXT_ITEM`**
(`src/lib/queries/fragments.ts`; `MODULE_CONTENT` does it for `moduleContent`). An
`internalLink` stores only a reference; the fragment resolves it to `target { _type, slug }`.
Skip it and those links render as plain text.

Use the `new-sanity-type` skill rather than doing this from memory.

Query constants are named for what they return:

| Returns                 | Name                   | Example                            |
| ----------------------- | ---------------------- | ---------------------------------- |
| One document by `$slug` | `GET_<SINGULAR>`       | `GET_TALK`, `GET_BLOG_POST`        |
| Every slug, for params  | `GET_<SINGULAR>_PATHS` | `GET_TALK_PATHS`                   |
| A listing               | `GET_ALL_<PLURAL>`     | `GET_ALL_TALKS`                    |
| Anything else           | descriptive            | `GET_HOMEPAGE_DATA`, `GET_SITEMAP` |

`GET_LANDING_PAGE` and `GET_LANDING_PAGE_PATHS` have no callers: there is no `/p/[slug]`
route yet, although `linkResolver` and the sitemap already point at `p/`.

## The résumé

`lib/queries/resume.ts` fetches a résumé variant; `lib/resume/toJsonResume.ts` maps it to
the [JSON Resume](https://jsonresume.org/schema) format. Variant highlight filtering
(`highlightTags`, `maxHighlights`) happens in the mapper, not in GROQ, so it is tested.
The result types in `lib/resume/types.ts` are hand-written — there is no Sanity typegen —
so change them with the projection.

`lib/resume/pdf/` renders that JSON Resume to a one-page PDF with `@react-pdf/renderer`.
`renderResumePdf` throws `ResumeOverflowError` rather than return a second page, and
`renderResumePdf.test.ts` renders a snapshot of the real content
(`__fixtures__/designEngineerFull.json`) so a template change that breaks the one-page fit
fails the tests. Keep the layout single-column with no letter-spacing on text: both break
text extraction for applicant tracking systems (letter-spacing turns "EDUCATION" into
"E D U C AT I O N"). Fonts are the site's own — Neue Haas Unica and Uxum Grotesque — registered in
`pdf/fonts.ts` from the `.woff` files in `public/fonts/` (react-pdf cannot read WOFF2).
Paths resolve from `process.cwd()`, so the PDF must be rendered with `apps/web` as the
working directory.

### Résumé routes

| Route                                       | Serves                                   |
| ------------------------------------------- | ---------------------------------------- |
| `/resume.pdf`, `/resume.json`               | The variant marked default in Sanity     |
| `/resume/<slug>.pdf`, `/resume/<slug>.json` | A named variant; unknown slugs 404       |
| `POST /api/revalidate/resume`               | Sanity webhook; expires the résumé cache |

`app/resume/[file]/route.ts` parses the extension itself — App Router segments cannot
carry a suffix. Route logic lives in `lib/resume/http.ts` (pure, tested); the cached
Sanity loaders are in `lib/resume/server.ts`. The rendered PDF itself is cached under the
`resume` tag, so it is rendered at most once per publish. `?download=1` on a PDF forces a
download.

The webhook needs `SANITY_REVALIDATE_SECRET` in Infisical and on the Railway `Web` service,
and a Sanity webhook (filter: résumé document types, on create/update/delete, projection
`{_type}`) pointing at `https://jorytindall.com/api/revalidate/resume` with the same
secret. Without it, résumé changes still appear — within a day, when the cache expires.

`@react-pdf/renderer` is listed in `serverExternalPackages` in `next.config.js`.

### The /resume page

`app/(pages)/resume/page.tsx` renders the default variant from the same cached JSON
Resume as `/resume.json` (`getResumeJson` in `lib/resume/server.ts`), through
`components/resume/`, with download and variant links. It shadows the old Sanity `page`
with slug `resume`, so `[slug]/page.tsx` skips that slug in `generateStaticParams`
(`DEDICATED_ROUTES`). Add a slug there whenever a dedicated route replaces a CMS page.

The Sanity dataset is public. Never add a private field (phone, street address) to the
résumé schemas expecting a projection to hide it; the test asserts none reach the output.

## Styling

- One `.module.css` per component, co-located.
- `src/styles/main.css` imports the built tokens by relative path into `node_modules`
  (`../../node_modules/tokens/dist/web/tokens.css`), then the files in `abstracts/`.
  Because it reaches into built output, `packages/tokens` must have been built — Turbo
  does that via `dependsOn: ["^build"]`.
- Use the semantic custom properties (`--color-semantic-*`), not the core ramp
  (`--color-core-*`). Dark theme is a `:root[data-theme='dark']` block, so anything
  written against a core token will not switch themes. `next-themes` sets the attribute.

## The portfolio password gate

Some portfolio projects are gated behind one shared password.

- `src/lib/auth/portfolioAccess.ts` — reads a `portfolio_access` cookie holding
  base64 `timestamp:password`, compares against `PORTFOLIO_ACCESS_PASSWORD`, expires
  after 7 days.
- `src/app/api/auth/portfolio/route.ts` — sets the cookie.
- `src/components/password-gate/` — the UI.

It is a shared secret in a cookie, not per-user auth. Don't extend it into something it
isn't without saying so.

## Gotchas

- **`next dev` appends a `nextjs-agent-rules` block to this file**, and re-adds it on every
  run. Do not commit it: `git checkout apps/web/AGENTS.md` after a dev session, or, if you
  have edited this file yourself, delete just that block. On a version with a security
  advisory, `next dev` also exits with a message addressed to AI agents whenever `.next/` is
  fresh; running it again continues. Deleting `.next/` between runs brings the exit back
  every time, so clean up only when you are done. Neither is a repo problem.
- **Running `next dev` in a sandboxed agent session:** Node's built-in `fetch` ignores
  `HTTPS_PROXY`, so Sanity calls fail with `getaddrinfo ENOTFOUND`. Start it with
  `NODE_USE_ENV_PROXY=1` (Node ≥ 22.21). The public Sanity settings are enough to render
  content pages without Infisical: `NEXT_PUBLIC_SANITY_PROJECT_ID=j9ccckrc`,
  `NEXT_PUBLIC_SANITY_DATASET=production`, `NEXT_PUBLIC_SANITY_API_VERSION=2024-01-01`.

- **The build fails hard without Sanity env vars.** `src/lib/sanity/config.ts` calls
  `createClient` at module scope, so `pnpm build` without Infisical throws
  `Configuration must contain 'projectId'` while collecting page data. Use
  `infisical run -- pnpm build`. The upside: a build that passes really did reach Sanity.
- **`src/lib/sanity/useSanityFetch.ts` is dead code** — a client-side fetch hook with no
  callers. All fetching is server-side via `lib/queries/`.
- **ESLint will walk `playwright-report/` if you let it.** Flat config does not read
  `.gitignore`; generated output is listed explicitly in `eslint.config.mjs`.
- `strict: false`, but `strictNullChecks: true`. Implicit `any` will not be caught here.
- **A link click straight after `page.goto()` can be swallowed by hydration.** React has
  attached its handler and calls `preventDefault`, but the router is not ready, so the
  click does nothing and raises no error — roughly one navigation in five. The footer
  tests wrap the click in `expect(...).toPass()` for this reason. The primary-nav tests
  look immune only because they click the menu toggle first, which cannot work until
  hydration is done.
- **The e2e suite submits the contact form for real.** `sendEmail` short-circuits when
  `E2E_TEST_MODE=true`, which `playwright.config.ts` sets on the dev server it starts.
  Without that guard every run delivered three live emails to `me@jorytindall.com`. For
  the same reason `reuseExistingServer` is `false` — a `pnpm web:dev` already on :3000
  would not have the flag set, and the suite would quietly start sending again. If a run
  fails with "port already in use", stop your dev server rather than re-enabling reuse.
- **Filling a form field via `page.evaluate` + `.value` does nothing here.** The forms are
  react-hook-form, which tracks state from change events, so a raw DOM assignment leaves
  the value empty as far as submission is concerned. Use `page.fill`. The honeypot test
  did this and was vacuous for it — it would have passed with the honeypot deleted.
- **The honeypot is not `display: none` on purpose** — bots skip fields that are. It is
  hidden off-screen at `left: -9999px` with `opacity: 0`, which Playwright still counts
  as _visible_ because the bounding box is non-empty. Do not "fix" a honeypot test by
  making the field genuinely hidden; that defeats it.
- **`public/sitemap*.xml` is generated and untracked.** `next-sitemap` writes it in
  `postbuild` (enabled by `enable-pre-post-scripts=true` in `.npmrc`), and Railway
  regenerates it on every deploy. It used to be committed and went stale by eight months.
- **`next-sitemap` does the sitemap and nothing else — `app/robots.ts` owns robots.txt.**
  Do not enable next-sitemap's `generateRobotsTxt`. It writes a static
  `public/robots.txt`, and a static file wins over the App Router route, so turning it on
  silently replaces the working robots.txt with one that has no sitemap pointer.
- **Page titles come from the root `title.template` in `app/layout.tsx`.** A route sets
  only its own name — `title: 'Blog'` renders as `Blog | Jory Tindall`. Do not re-add the
  suffix by hand; use `title: { absolute: '...' }` to opt out of it. The root
  `openGraph`/`twitter` blocks deliberately set no `title` or `description`, because Next
  fills those per route from the resolved page values — setting them at the root pins
  every page's og:title to the homepage's.
- **The Spotify sign-in expires every six months**, counted from when Jory last approved it,
  not from last use. The logs then show `invalid_grant`, now playing disappears from the
  header without an error, and `lib/spotify/reportError.ts` sends an email. To fix it, run
  `pnpm --filter web spotify:auth` and save the new `SPOTIFY_REFRESH_TOKEN` in Railway and
  Infisical. The script's redirect URI must be listed on the app in the Spotify dashboard.
  Agents can't run it, because it needs a person to sign in and prints a secret.
