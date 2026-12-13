# Session Recap

_Last updated: 2026-12-12 (late evening)_

Stable facts, domain rules (including the new set sort order), the Vercel setup and both import scripts are in [project-overview.md](project-overview.md). The API design is in [api-design.md](../../docs/devnotes/api-design.md). Older recaps are in [history.md](history.md), oldest first; the entry before this one covers the content import. Testing per phase is in [testing-plan.md](testing-plan.md). [current-feature.md](current-feature.md) is **stale** (Phase 4, 2026-12-09); ignore it.

## Where things stand

**The site is live and working** at `https://swe-handbook.vercel.app`: the API answers (`/api/v1/health` 200), every client route loads on refresh, and the content is published (21 subjects). This session fixed the Vercel deployment, then did polish: SEO metadata, the `{}` favicon, sets in study order, the Node pin, the README rewrite, three new SWE Handbook deep-dive sets with an `import-sets` script, a wider Study/Test sidebar, and password Show/Hide skipped by Tab. **Committed up to `4e928be`.** Uncommitted at writing: the import scripts' untracking (`git rm --cached`, staged), the root `.gitignore`, the README and these context files; the user commits. Another session added `waitUntil` for emails in `server/controllers/authController.ts`, in the same commit.

**Next steps, in order (none started):**
1. **Run the server tests** the set-order change touched: `test/content.test.ts`, `test/dashboard.test.ts`, `test/study.test.ts`. They never ran because Postgres.app was closed. `dashboard.test.ts` expects mastered sets in the order A, B, E; this passes only if its fixtures create sets alphabetically. The client tests all pass.
2. The user checks on the live site: password reset email arrives (Brevo `EMAIL_FROM` must be a verified sender), main flows, favicon and share preview.
3. Leftovers in Open items, then Phase 13 QA (ask first, per testing-plan.md).

## What was built this session

- **Vercel server crash, fixed:** `vercel.json` `server.buildCommand: "rm -rf dist"`. Root cause and how to inspect the bundle are in project-overview (Hosting). The root `package.json` added earlier was useless and was deleted. The client service has `rewrites: [{ source: "/(.*)", destination: "/index.html" }]` for SPA refreshes. `app.ts` sets `trust proxy` in production. Analytics import is `@vercel/analytics/react` (`/next` broke the Vite build).
- **Repo hygiene:** root `.gitignore` has `node_modules/`, `.vercel` and `.env*`. The Vercel CLI is used through `npx vercel@latest` (global npm installs fail with EACCES on this Mac; don't use sudo). The repo is linked to `naty-9f41/swe-handbook`.
- **SEO** in `client/index.html`: title "SWE Handbook | Software Engineering Interview Flashcards", 159-character description, robots, theme-color `#0f0f0f`, color-scheme, Open Graph and Twitter tags with absolute `https://swe-handbook.vercel.app/og-image.png` URLs. `client/public/`: `favicon.svg` (green `#20b621` `{}` in Roboto Mono Bold, converted to vector paths because favicons can't load web fonts), `apple-touch-icon.png` (180, `{}` on dark), `og-image.png` (1200×630, still shows `{swe}`), `robots.txt` (disallows /admin, /dashboard, /account, /reset-password, /unauthorized, /logout, /api/), `sitemap.xml` (/, /study, /resources, /signup, /login). The home route's tab title is "Interview Prep Flashcards".
- **Set order = id order** (details in project-overview, List search and sort): `server/models/subjectModel.ts` (both published set queries) and `dashboardModel.ts` use `sets.id`. `server/utils/listOptions.ts` `readListOptions(query, sorts)` now takes the list's sorts, default first: subjects `["name", "sets"]`, admin sets `["added", "name", "cards"]` (`setModel.ts` `ORDER_BY.added` = `sets.id`). Client: `SetSort` includes `"added"` and `DEFAULT_SET_OPTIONS.sort = "added"`; admin `SET_SORTS` starts with "Study order" / "Newest first"; the student `SET_LIST_SORTS` in `features/study/listQuery.ts` starts with "Study order" (`"order"`, filter only, keeping the server's order).
- **Node pinned:** `"engines": { "node": "22.x" }` in both package.json files, plus a root `.nvmrc` (`22`).
- **README** rewritten for GitHub visitors: live link, features by role, grade labels (Don't Know, Shaky, Almost, Mastered), Leitner rules, stack table, structure, local setup, scripts, deployment.
- **Import scripts (local only: git-ignored and untracked, see Open items):** parsing and checks moved to `server/scripts/contentFiles.ts` (`problems`, `parseSubject`, `subjectFolders`, `describeDatabase`, `LIMITS`; `ParsedSet` now has `file`). New `server/scripts/importSets.ts` (`npm run import-sets`) adds a folder's new sets to an existing subject as **published**. It matches the subject by slug or lowercased name, or by `--into=<slug>`. It creates the subject (published) if missing, publishes it if it's a draft, skips sets whose slug or name exist, and stops if two subjects match. Its dry run rolls back.
- **New deep-dive content:** `docs/research/my-project-deep-dive/03-swe-handbook-build-and-design.md` (14 cards), `04-swe-handbook-data-flow-and-security.md` (14) and `05-swe-handbook-working-with-ai.md` (12), first person, facts checked against the code. **Imported to Neon and published**, after sets 01–02, in `my-project-deep-dive`. `_subject.md` says "# Subject: My Project Deep Dive" to match the site. The user should rewrite them in their own words.
- **UI:** `features/study/page/SubjectLayout.tsx` sidebar column is `lg:320px`, `xl:380px` (was 260; 380 fits "Software Engineering Fundamentals", measured at 280px of text plus about 94px of padding and caret). `features/auth/components/PasswordField.tsx` Show/Hide button has `tabIndex={-1}`, which applies to every password field.

## Decisions and their reasons

- **Sets ordered by id, not `created_at`:** the import inserts every set in one transaction with the same `now()`, so ids are the only reliable file order. Subjects stay A–Z. (Rejected for now: an editable `position` column; only needed to insert a set mid-subject.)
- **Admin and student set lists default to "Study order"**, so admins see what students see.
- **Show/Hide out of the Tab order** (user): Tab goes input to input. Trade-off told to the user: keyboard-only users can't reach it.
- **Sidebar 380px** matches the user's screenshot; 320px from 1024 to 1279px protects the content column.
- **Favicon is `{}`, not `{swe}`** (user): `{swe}` was unreadable at 16px.
- **Publishing in bulk:** the user ran `UPDATE subjects/sets SET status='published' WHERE status='draft'` in Neon's SQL Editor. That editor runs the whole script at once, so BEGIN/ROLLBACK can't be used to preview.

## Open items

- **Personal subject folders renamed** (2026-12-12): `docs/research/` and `docs/raw/` now use `my-project-deep-dive`, `my-behavioral-interview-practice` and `my-employment-history`, and their `_subject.md` names match the site, so both import scripts skip or extend the right subjects (dry runs confirmed). The three import files in `server/scripts/` are git-ignored and untracked (`git rm --cached`, staged for the user's commit); the README row for import-content was removed.
- **og-image.png** still shows `{swe}`; offered to switch it to `{}`, no answer.
- **Hard-coded domain** `swe-handbook.vercel.app` in index.html, robots.txt and sitemap.xml: update if a custom domain (`swehandbook.diapr.org`) is added, along with `CLIENT_ORIGIN`.
- **Deployment leftovers:** Neon `sslmode=verify-full`; rate limits are in memory per serverless instance (a shared store like Upstash later); submit the sitemap to Google Search Console; code splitting done (see Lazy routes below); Study could be made lazy too.
- **Earlier review items** (my-behavioral-interview-practice, my-employment-history, my-project-deep-dive wording; the fullstack/devops overlap; the agents' unsure notes in each `_subject.md`) are now edited in the admin, not in files.
- **Lazy routes (2026-12-12, late):** every student page (Dashboard, Account, all Test pages) and every admin page loads through `router/lazyPage.tsx` (function-form `lazy`, page + loader in parallel; the object form broke tests because React Router empties the object after loading). Study, Resources, auth pages and layouts stay in the main bundle. Main JS 568 → 326 kB (plus a 105 kB vendor chunk); no chunk-size warning. Spinners: `ScreenSpinner` (min-h-dvh, centered) for AuthProvider and Logout, `PageSpinner` (60dvh, centered) for every HydrateFallback.
- **Untested:** `importContent.ts`, `importSets.ts`, `contentFiles.ts`; the new "added" sort and Study order options; set id ordering in the student queries; the earlier client list in history.md. Batch these when the user asks.
- DSA raw files are in `docs/raw/data-structures-and-algorithms/`, but DSA (11 sets) is already imported; ask before doing more there.

## Working with this user

- They decide quickly and want it carried out; present facts and one recommendation, then do it. When they say "implement", don't stop to re-confirm approved pieces.
- They commit themselves. Give a commit message in their style: one long paragraph of past-tense sentences. Never run git add or commit unless asked; `git rm` on a stray file was fine when they agreed.
- They paste Vercel logs and screenshots. Use the Vercel CLI (`npx vercel@latest`, already logged in and linked) to read logs and build locally instead of asking for pastes. Production database reads are fine with a scratch `.mts` script run by `npx tsx` (CommonJS `.ts` fails on top-level await). Writes to Neon only when asked (the import-sets run was asked for).
- Before changing an existing test because behavior changed on purpose, say so in the report.
- Give short status lines during long work; they ask "what's the update?" when Claude goes quiet.
- Memory files: `flashcard-content-rules`, `review-piece-by-piece`, `tests-only-on-request`, `user-does-browser-checks`, `keep-auth-tests`.

## Verification status

2026-12-12, late evening, on commit `4e928be` (clean tree):
- `client/`: `npx tsc -p .`, `npm run lint` and `npm run build` pass (the build warns about a >500 kB chunk).
- `server/`: `npx tsc --noEmit -p .` passes.
- Client tests run this session: auth, account, study, test, router, list query and admin content (600+ tests), all passing.
- Server tests: **not run** (Postgres.app closed); see Next steps 1.
- Live: `/api/v1/health` 200; `/api/v1/subjects` lists 21 published subjects; `my-project-deep-dive` returns its 5 sets in file order.
