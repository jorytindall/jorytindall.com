# Résumé

Sanity is the single source of truth. One set of documents feeds three outputs:

| URL                                   | What                                           |
| ------------------------------------- | ---------------------------------------------- |
| `/resume`                             | The page on the site (default variant)         |
| `/resume.pdf`, `/resume/<slug>.pdf`   | One-page PDF; add `?download=1` to download it |
| `/resume.json`, `/resume/<slug>.json` | [JSON Resume](https://jsonresume.org/schema)   |

## Edit the content

1. In the Studio, open **Résumé** (bottom of the sidebar).
2. Edit the **Profile**, a role under **Experience**, a **Skill Group** or **Education**.
3. **Publish.** Drafts never appear on the site.

The Sanity webhook clears the cache on publish, so the change shows on the next request
to any of the URLs above; no deploy needed. If the webhook is down, changes still appear
within a day.

Keep in mind:

- **It must fit on one page.** If a variant overflows, its PDF returns an error
  ("could not be generated") rather than a second page. Trim highlights until it fits.
  The Studio warns at more than six highlights per role or five roles per variant.
- **Everything in these documents is public.** The dataset is public, so never add a
  phone number, street address or anything else private, even in a field the site
  doesn't show.

## Add a variant

1. **Résumé → Variants → New.** Give it a title (e.g. "Design") and generate the slug;
   the slug becomes `/resume/<slug>.pdf`.
2. Add roles under **Experience**, in display order. For each, optionally:
    - **Highlight Tags:** show only highlights carrying one of these tags (e.g.
      `design`). Tag highlights on the role itself. Empty means all highlights.
    - **Max Highlights:** cap the count for this variant.
3. Pick **Skills** and **Education**. Optionally override the headline or summary.
4. Tick **Default Variant** if it should be served at `/resume.pdf`, `/resume.json` and
   `/resume`. Only one variant can be the default.
5. Publish, then open `/resume/<slug>.pdf` to check it fits on one page.

Other variants are listed on `/resume` automatically.

## Deploy

Content changes never need a deploy. Code changes deploy when merged to `main`: Railway
builds the `Web` service for changes under `apps/web/`, and `Admin` for `apps/admin/`.

## When something is wrong

| Symptom                                | Likely cause                                                          |
| -------------------------------------- | --------------------------------------------------------------------- |
| A URL returns 404                      | Not published, wrong slug, or no variant is marked default            |
| A PDF returns "could not be generated" | Content overflows one page; Railway `Web` logs show a `[resume]` line |
| A publish doesn't show up              | Webhook: check its attempts log in sanity.io/manage (expect 200)      |
| Webhook attempts return 401            | `SANITY_REVALIDATE_SECRET` differs between Sanity and Railway         |

Setup details for the webhook are in [`apps/web/AGENTS.md`](../../../AGENTS.md).

## Code

| Path                                 | Role                                              |
| ------------------------------------ | ------------------------------------------------- |
| `apps/admin/schemas/*/resume/`       | Sanity schemas                                    |
| `apps/web/src/lib/queries/resume.ts` | GROQ queries                                      |
| `toJsonResume.ts`                    | Sanity → JSON Resume; variant highlight filtering |
| `pdf/`                               | The PDF template, fonts and one-page guard        |
| `http.ts`, `server.ts`               | Route logic (tested) and cached Sanity loaders    |
| `apps/web/src/components/resume/`    | The `/resume` page body                           |

Tests run in `pnpm verify`. `__fixtures__/designEngineerFull.json` is a snapshot of real
content used to check the one-page fit and text extraction; refresh it when the content
changes substantially, so the tests keep checking what is actually published.
