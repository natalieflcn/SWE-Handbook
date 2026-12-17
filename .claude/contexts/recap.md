# Session Recap

_Last updated: 2026-12-16_

Stable facts, domain rules, the Vercel setup and the import scripts are in [project-overview.md](project-overview.md). The API design is in [api-design.md](../../docs/devnotes/api-design.md). Older recaps are in [history.md](history.md), oldest first; search it for detail on the email fix, flip card, lazy routes and spinners. Testing per phase is in [testing-plan.md](testing-plan.md). [current-feature.md](current-feature.md) is **stale** (Phase 4, 2026-12-09); ignore it.

## Where things stand

All roadmap features are built and the site is live at `https://swe-handbook.vercel.app`. This session changed **test times to run from a test's start to the last question's self-grade** (or expiry), instead of adding up the question timers. It's committed and pushed in `a4874ec`, and migration 011 has run on the live Neon database. Whether the Vercel deploy succeeded wasn't checked.

**Next steps, in order:**
1. **Confirm emails work on the live site** (no confirmation seen yet). After the `VERCEL_ENV` fix (`7c09e74`), the user still has to sign up with a new address (a Gmail `+alias` works). Then read `npx vercel@latest logs --environment production -n 300 --json` (only the last ~30 min are kept). Success = long `combined` log lines (`"POST /api/v1/users HTTP/1.1" 201 …`), no `--- Email to … ---` line, no `ERR_ERL_…` errors, and the email in Brevo → Transactional → Logs. If the server won't start with `BREVO_SMTP_LOGIN and BREVO_SMTP_KEY are both needed.`, the Brevo values in Vercel are empty: the user re-enters them and redeploys.
2. **Simplified card answers** (see Open items): find out from the user where the review stands.
3. **Server tests** not known to have run since the set-order and email changes: `test/content.test.ts`, `test/study.test.ts`, `test/auth.test.ts`, `test/authReview.test.ts`. Only when the user asks; Postgres.app must be open.
4. Open items below, then Phase 13 QA (ask first, per testing-plan.md).

## Code architecture (as built)

See "Current state" in project-overview.md. Recent additions it doesn't cover:

- **Test duration:** `server/migrations/011_add_test_duration.sql` adds `duration_ms` (`ended_at - started_at`) to the `test_scores` and `latest_scores` views, so past tests got it too.
  - The API sends it as `durationMs` on each test; `fastestMs`/`slowestMs` and the best/worst tie rule (`server/utils/dashboard.ts`) use it.
  - The results page works it out in the browser: `useTestSession` keeps `endedAt`, and `getResults(state, durationMs)` gives the total and the average per question. Labels say "Total Time".
  - It's `DOUBLE PRECISION` because an INTEGER overflows after 24 days and `pg` returns a BIGINT as text.
  - `clock_ms` is still stored per answer and still in the views, but no page shows it. The question timer still pauses at the reveal.
- **Scrolling review lists:** `ReviewGroup` in `client/src/features/test/components/TestResults.tsx`.
  - Only the `<ul>` scrolls (`max-h-[376px]`, about five one-line questions plus the top of a sixth), so the header stays put without `sticky`. Short lists shrink to fit. Uses the `scrollbar-subtle` utility from `index.css`.
  - The padding and negative margins (`-mr-4 -ml-1 p-1 pr-4`) stop focus outlines being clipped and put the scrollbar in the panel's padding. `relative` keeps the absolutely positioned `sr-only` grades inside the scroller. Don't remove these as clutter.
  - Opening a question calls `scrollIntoView({ block: "nearest" })` from the `<details>` `onToggle`, so an answer near the bottom comes into view. Smooth only under `motion-safe`.
- **Lazy routes:** `client/src/router/lazyPage.tsx`, `lazyPage(title, loadPage, loadLoader?)`, used for Dashboard, Account Settings, every Test page and every admin page. Study, Resources, Home, auth pages and layouts stay in the main bundle.
- **Spinners** (`components/ui/Spinner.tsx`): `ScreenSpinner` (login check, `/logout`), `PageSpinner` (every `HydrateFallback`), `Spinner` (panels and lists).
- **Card text** needs Tailwind's `wrap-anywhere` wherever it's shown, because answers can contain long code without spaces.
- **Home Dashboard section** (`features/guest/home/components/`): `DashboardFlipCard` (front `DashboardPreview`, back `TrackRecordPreview`), flipped by mouse hover or by a transparent button for touch and keyboard.
- **Subject Track Record** on `/test/:subjectSlug`: `SubjectTrackRecordPanel`, from `GET /subjects/:subjectSlug/track-record`.

## Decisions and their reasons

- **Test time counts reading answers and grading** (user, 2026-12-16), reversing the earlier "time on the clock" rule. If someone reveals an answer and walks away, that time counts; the user was told and didn't ask for a cap.
- **Migrations should keep the deployed code working:** 011 added a column instead of renaming `clock_ms`, so it could run before the deploy. Run the migration first, then push.
- **Review panels have a capped height** (user): long lists made the results page too long, and people should be able to skip past them to the rest of the summary.
- **Production detection also uses `VERCEL_ENV`**: Vercel ignored the dashboard's `NODE_ENV`, even after re-saving it and redeploying.
- **Flip card: dashboard front, track record back** (user), kept short: Time on the Clock and the Strongest/Weakest Subject tiles were cut, and the history shows two rows. Its width is capped (445px); shrinking the content by 25% looked awkward.
- **Route `lazy` uses the function form, not the object form.** React Router empties a lazy object after loading it, which broke 7 tests in `AppRoutes.test.tsx`.
- **`AdminLayout` is a normal import:** it's tiny, and lazy loading risked a blank admin shell.
- **No CDN caching of subject and set lists:** admin edits would show up late.

## Open items

- **Simplified card answers (not this session's work; purpose read from the files' own header comments):** `server/seeds/content-v1.ts` is "the live answers as of 2026-12-15, before simplifying" and `content-v2.ts` is "the answers simplified for a first junior interview, for review". `server/seeds/content-v2/` holds the same content as Markdown per subject, with `_review.md` and `_notes.md` files and `card-ids.json` (the database ids of each set and its cards). Whether v2 has been approved or applied to Neon is **unknown**: ask, and don't write to the database without the user's go-ahead.
- **Personal content is now in git:** those seed files include `my-employment-history`, `my-behavioral-interview-practice` and `my-project-deep-dive`. They're pushed in `e249ec0`. `docs/raw` and `docs/research` were git-ignored, so this may not be intended. Repo visibility wasn't checked; raised with the user at the 2026-12-15 refresh, no answer seen.
- **Slug mismatch:** `content-v2.ts` uses `swe-fundamentals-2`, while project-overview.md lists `swe-fundamentals`. Check the live slug before relying on either.
- **"+8 since your last attempt"** on the home page's Track Record preview isn't in the real `TrackRecordPanel`; asked twice whether to keep it, no answer.
- **Flip-card caption** ("Hover or tap to see a set's track record") was added unasked; the user may remove it.
- **og-image.png** still shows `{swe}`; offered `{}`, no answer.
- **Hard-coded domain** `swe-handbook.vercel.app` in index.html, robots.txt and sitemap.xml; update with `CLIENT_ORIGIN` if a custom domain is added.
- **Deployment leftovers:** Neon `sslmode=verify-full`; in-memory rate limits per serverless instance (a shared store like Upstash later); submit the sitemap to Google Search Console; Study could be lazy-loaded too. The Vercel project setting says Node 26 while `engines` pins 22.x (warning only); suggested setting it to 22.x.
- **LinkedIn post:** drafted in chat only, not saved. Before reusing it, check two claims with the user that were Claude's wording: that they wrote the SQL by hand, and "first full-stack app". Suggested edits: add the live link, soften "a week" and "would have taken me months", mention something learned without AI. A second post showing the features is planned.
- DSA raw files are in `docs/raw/data-structures-and-algorithms/`, but DSA is already imported; ask before doing more there.
- **Untested** (batch when the user asks):
  - `TestResults`: the scrolling review lists and scrolling an opened question into view. No test file renders this page; jsdom has no `scrollIntoView`, so a test must stub it.
  - `DashboardFlipCard`, `DashboardPreview`, `TrackRecordPreview`; `lazyPage`; `ScreenSpinner` and `PageSpinner`; card text wrapping; `InfoTooltip`'s `align="end"`.
  - `sendInBackground` with `waitUntil`; the `VERCEL_ENV` branch of `isProduction`; `importContent.ts`, `importSets.ts`, `contentFiles.ts`.
  - The "added" sort and Study order options; set id ordering; the earlier client list in history.md.
  - **Subject test history (2026-12-16, uncommitted):** `SubjectTestHistory` (the dialog), `AttemptHistory`, `useAttemptPages`; and `SubjectSidebar` scrolling the selected subject to the top. Checked once with throwaway tests, since deleted. The endpoint itself is covered (`subjectTestHistory.test.ts`, `permissions.test.ts`).
  - **Cards Mastered column (2026-12-17, uncommitted):** the history table's Expired column is now Cards Mastered (`masteredCount`, from `test_scores.mastered_count`, i.e. answers graded 4). The API side is covered: `testMode.test.ts` and `subjectTestHistory.test.ts` now expect `masteredCount` and pass. The table column itself has no test.
  - The "Total Time" figures as shown in `TestResults`, `TestHistory` and `TrackRecordPanel`.
  - Already covered: test duration logic (`testSession.test.ts`, `useTestSession.test.ts`, `testModeReview.test.ts`, `subjectTrackRecord.test.ts`); the subject Track Record (`subjectTrackRecord.test.ts`, `permissions.test.ts`, `SubjectTrackRecordPanel.test.tsx`, `TestPicker.test.tsx`).

## Working with this user

- They decide quickly and want it carried out; present facts and one recommendation, then do it. When they say "implement", don't re-confirm approved pieces. For larger visual changes they like a mockup on a design canvas first, then pick and tweak; small UI fixes go straight into code.
- They commit themselves. When they ask for a commit message, use their style: one long paragraph of past-tense sentences, plus the `Co-Authored-By` line, and say which files to stage when other changes are in the tree. Never run git add or commit unless asked.
- **`server/.env` points at the live Neon database**, so `npm run migrate` and any script run from `server/` act on production. Get the user's go-ahead before writing to it; they asked for the 011 run. The server tests use the local `handbook_test` database instead.
- They do the browser checks; don't list one as remaining work.
- Use the Vercel CLI (`npx vercel@latest`, logged in, linked to `naty-9f41/swe-handbook`) to read runtime logs and env var names yourself instead of asking for pastes. Never pull Sensitive env values.
- Another Claude session may edit the repo at the same time: re-check `git status` before overwriting, and mention unexpected changes.
- Give short status lines during long work; they ask "what's the update?" when Claude goes quiet.
- Memory files: `flashcard-content-rules`, `review-piece-by-piece`, `tests-only-on-request`, `user-does-browser-checks`, `keep-auth-tests`.

## Verification status

2026-12-16, on `a4874ec` (tree clean and level with `origin/main` before this recap):
- `client/`: `npx tsc -p .`, `npm run lint` and `npm run build` pass; main bundle 326 kB.
- `server/`: `npx tsc --noEmit -p .` passes.
- Tests run for the time change, all passing: client `src/features/test` and `src/router` (100); server `subjectTrackRecord`, `testModeReview`, `testMode` and `dashboard` (63). The full suite wasn't run.
- Neon after migration 011: all 15 saved tests have a duration, none shorter than its question timers (19 s to about 38 min).
- Live: emails not yet confirmed after `7c09e74`; see Next steps 1.
