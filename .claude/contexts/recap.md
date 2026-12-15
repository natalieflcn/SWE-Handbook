# Session Recap

_Last updated: 2026-12-14_

Stable facts, domain rules, the Vercel setup (now including production mode, `waitUntil` and how to read runtime logs) and the import scripts are in [project-overview.md](project-overview.md). The API design is in [api-design.md](../../docs/devnotes/api-design.md). Older recaps are in [history.md](history.md), oldest first; the entry before this one covers the deployment fixes, SEO, set order and lazy routes. Testing per phase is in [testing-plan.md](testing-plan.md). [current-feature.md](current-feature.md) is **stale** (Phase 4, 2026-12-09); ignore it.

## Where things stand

The site is live at `https://swe-handbook.vercel.app`. This session fixed **signup and reset emails never reaching Brevo** and replaced the home page's Dashboard preview with a **flip card**. Everything is **committed, up to `8a1017c`** (the user's "Updated footer links"); the tree was clean at writing. Another Claude session worked in the repo at the same time (lazy routes, wrap-anywhere card text, untracking the import scripts); its work is in `996078d` and `592728f`.

**Next steps, in order:**
1. **Confirm emails work on the live site.** `7c09e74` (the `VERCEL_ENV` fix) is committed; the user still has to sign up with a new address (a Gmail `+alias` works) after it deploys. Then read the logs: `npx vercel@latest logs --environment production -n 300 --json` (only the last ~30 min are kept). Success = the long `combined` format (`"POST /api/v1/users HTTP/1.1" 201 …`), no `--- Email to … ---` line, no `ERR_ERL_…` rate-limit errors, and the email listed in Brevo → Transactional → Logs. If the server won't start with `BREVO_SMTP_LOGIN and BREVO_SMTP_KEY are both needed.`, the Brevo values in Vercel are empty: the user re-enters them and redeploys.
2. **Server tests** never run since the set-order change and the email changes (Postgres.app was closed): `test/content.test.ts`, `test/dashboard.test.ts`, `test/study.test.ts`, `test/auth.test.ts`, `test/authReview.test.ts`. Only when the user asks.
3. Open items below, then Phase 13 QA (ask first, per testing-plan.md).

## What was built this session

- **Email fix, part 1 (`4e928be`):** `server/controllers/authController.ts` `sendInBackground` wraps `sendEmail(...)` in `waitUntil` from `@vercel/functions` (added to `server/package.json`), so the serverless function isn't stopped before the send finishes. It does nothing extra locally.
- **Email fix, part 2 (`7c09e74`), the real cause:** the runtime logs showed morgan's `dev` format, i.e. `env.isProduction` was false on Vercel even with `NODE_ENV=production` set (and re-saved) in the dashboard. `server/config/env.ts` now has `isProduction = NODE_ENV === "production" || VERCEL_ENV === "production"`. In development mode the server had skipped Brevo and printed every email, reset links included, to the logs; it had also left the login cookie without `secure` and `trust proxy` off (hence the `ERR_ERL_UNEXPECTED_X_FORWARDED_FOR` errors). Preview deployments (`VERCEL_ENV=preview`) still print emails. `app.ts`'s dev-only CORS still checks `NODE_ENV === "development"`, unaffected.
- **Brevo facts checked:** the sender `SWE Handbook <no-reply@swehandbook.diapr.org>` is verified with DKIM and DMARC (the user owns `diapr.org`); Authorised IPs blocking is **off**; Brevo's log had only one email ever (2026-12-11, sent from the user's laptop with production settings). The Vercel env list has `NODE_ENV`, `BREVO_SMTP_LOGIN`, `BREVO_SMTP_KEY`, `EMAIL_FROM`, `CLIENT_ORIGIN`, `DATABASE_URL`, `JWT_*`, `VITE_API_URL` in Production; Sensitive values always show blank when edited (don't save a blank one).
- **Home page Dashboard section** (`client/src/features/guest/home/components/`, committed in `996078d`):
  - `DashboardFlipCard.tsx`: both faces in one grid cell (`[grid-area:1/1]`, `backface-hidden`, back `rotate-y-180`) inside `perspective-[1600px]`/`transform-3d`, 700ms `ease-[cubic-bezier(0.45,0.05,0.2,1)]`, `motion-reduce:transition-none`. A mouse flips it on pointer enter/leave (only `pointerType === "mouse"`, so a tap isn't read as hover plus click); touch and keyboard use a transparent `<button>` over the card (`aria-label="Show a sample track record"`, `aria-pressed`). Faces get `aria-hidden` by state. A caption under it: "Hover or tap to see a set's track record".
  - `DashboardPreview.tsx` (front, from canvas option C): "Dashboard / Your Report Card", Overall Average donut (72%) beside Tests Taken / Questions Answered / Questions Mastered with each label on two lines so they align, a 26-week Test Streak calendar (fixed made-up pattern; streaks counted from it), two Needs Review rows (58%, 46%) with a "Study" pill.
  - `TrackRecordPreview.tsx` (back; renamed from `ReportCardPreview.tsx`): "React · Effects and Data Fetching" top-left, an `<hr>`, "Track Record", "3 attempts · Last taken Dec 9, 2026", Latest Score donut with "+8 since your last attempt", Average/Best/Lowest bars, Test History showing the latest two of three attempts (date, time, change, score). All numbers derive from `ATTEMPTS`.
  - Both faces are one `role="img"` each with a full `aria-label`. Colored scores are `font-display text-[19px] font-bold tabular-nums` like the real tables, because orange-100 and red text fail contrast at 14px.
  - `HomePageDashboard.tsx`: card is `mx-auto max-w-[445px] flex-[1_1_400px]`; intro text now adds "Every set also keeps its own track record of your scores, times and past attempts." and a fourth checklist item "Follow each set's track record, attempt by attempt".
- **Design canvas (outside the repo):** "SWE Handbook — Home dashboard preview options", `https://claude.ai/artifact/5SN96KQxqLENeKwZtmDRsf` (slug `23ef2d34-2575-45e7-989a-53585d730d5a`): options A (dashboard summary), B (track record), C (summary + test streak). It doesn't reflect the final tweaks.

## Decisions and their reasons

- **Production detection also uses `VERCEL_ENV`**: Vercel ignored the dashboard's `NODE_ENV`. (First tried: re-saving `NODE_ENV=production` and redeploying; didn't work.)
- **Flip card: dashboard front, track record back** (user): shows both features without taking more space. The user wanted it short: Time on the Clock and the Strongest/Weakest Subject tiles were cut, the history shows two rows.
- **Card size:** shrinking the content by 25% looked awkward (user), so only the width was capped (495px, then 445px); text and spacing stay full size.
- **Sample 39% became 46%**: a score under 40% is only reachable with expired questions.

## Open items

- **"+8 since your last attempt"** on the Track Record preview isn't in the real `TrackRecordPanel`; asked twice whether to keep it, no answer.
- **Flip-card caption** ("Hover or tap…") was added unasked; the user may remove it.
- **og-image.png** still shows `{swe}`; offered `{}`, no answer.
- **Hard-coded domain** `swe-handbook.vercel.app` in index.html, robots.txt, sitemap.xml; update with `CLIENT_ORIGIN` if a custom domain is added.
- **Deployment leftovers:** Neon `sslmode=verify-full`; in-memory rate limits per serverless instance (a shared store like Upstash later); submit the sitemap to Google Search Console; Study could be lazy-loaded too. Vercel project setting says Node 26 while `engines` pins 22.x (warning only; runtime is `nodejs22.x`); suggested setting the project to 22.x.
- **Subject Track Record on `/test/:subjectSlug` (2026-12-15) is tested:** `server/test/subjectTrackRecord.test.ts` (record fields, drafts, 404, and the best/worst tie rule shared with the Dashboard), `permissions.test.ts`, `SubjectTrackRecordPanel.test.tsx`, `TestPicker.test.tsx`. Not covered: `InfoTooltip`'s `align="end"` (layout only).
- **Untested:** `TestResults`' scrolling review lists (Needs Review and Strengths, 2026-12-15; layout only); `DashboardFlipCard`, `DashboardPreview`, `TrackRecordPreview`; `sendInBackground` with `waitUntil`; the `VERCEL_ENV` branch of `isProduction`; `importContent.ts`, `importSets.ts`, `contentFiles.ts`; the "added" sort and Study order options; set id ordering; the earlier client list in history.md. Batch these when the user asks.
- DSA raw files are in `docs/raw/data-structures-and-algorithms/`, but DSA is already imported; ask before doing more there.

## Working with this user

- They decide quickly and want it carried out; present facts and one recommendation, then do it. When they say "implement", don't re-confirm approved pieces. For visual changes they like a mockup on a design canvas first, then pick and tweak.
- They commit themselves. Give a commit message in their style: one long paragraph of past-tense sentences, plus the `Co-Authored-By` line, and say which files to stage when other changes are in the tree. Never run git add or commit unless asked.
- Use the Vercel CLI (`npx vercel@latest`, logged in, linked to `naty-9f41/swe-handbook`) to read runtime logs and env var names yourself instead of asking for pastes; the user can't easily find runtime logs in the dashboard and pastes build logs instead. Never pull Sensitive env values.
- Another Claude session may edit the repo at the same time: re-check `git status` before overwriting, and mention unexpected changes (e.g. a stray `zz-scratch.test.tsx` once broke `tsc`).
- Give short status lines during long work; they ask "what's the update?" when Claude goes quiet.
- Memory files: `flashcard-content-rules`, `review-piece-by-piece`, `tests-only-on-request`, `user-does-browser-checks`, `keep-auth-tests`.

## Verification status

2026-12-14, on commit `8a1017c` (clean tree):
- `client/`: `npx tsc -p .`, `npm run lint` and `npm run build` pass; main bundle 326 kB, no chunk-size warning.
- `server/`: `npx tsc --noEmit -p .` passes.
- No tests were run this session (server auth tests failed to start: local Postgres not running).
- Live: emails not yet confirmed after `7c09e74`; see Next steps 1.

---

## Added notes: the parallel session (2026-12-12 to 2026-12-15)

_Appended 2026-12-15 at the user's request, from the other session mentioned above. Nothing above was changed. Its code is committed in `996078d` (lazy routes, spinners) and `592728f` (card text wrapping)._

### What was built

- **Lazy routes:** `client/src/router/lazyPage.tsx`, `lazyPage(title, loadPage, loadLoader?)`, returns a route's `lazy` function. It downloads the page and its loader together and wraps the page in `Page` for the tab title. Used by `StudentRoutes.tsx` (Dashboard, Account Settings), `features/test/testRoute.tsx` (every Test page) and `AdminRoutes.tsx` (every admin page). `shouldRevalidate` stays directly on the route.
- **Still in the main bundle:** Study, Resources, Home, the auth pages and all layouts, plus Study's `subjectsLoader` and `SubjectLayout`, which Test shares.
- **Size:** the main JS file went from 568 kB to 326 kB. A guest's first load is about 440 kB, because the 105 kB React Router chunk and a few small files load with it (about 135 kB gzipped).
- **Centered spinners** in `components/ui/Spinner.tsx`: `ScreenSpinner` (whole window) for `AuthProvider`'s login check and `/logout`; `PageSpinner` (60dvh, under the nav) for every `HydrateFallback`. The default `Spinner` is for panels and lists.
- **Card text wrapping:** Tailwind's `wrap-anywhere` on question and answer text in `StudyCard` (Test sessions use it too), `QuestionBank`, `SessionSummary`, `TestResults`, `TestHistory`, `SetPage`, `AdminDashboardTables` (Most Missed) and `HeroFlashcard`. Any new place that shows card text needs it, because answers can contain long code with no spaces.

### Decisions and their reasons

- **`lazy` uses the function form, not the object form.** React Router empties a lazy object after loading it, so a second router built from the same routes shows Not Found. That broke 7 tests in `AppRoutes.test.tsx`.
- **`AdminLayout` is a normal import:** it's tiny, and making it lazy risked a blank admin shell on a fresh load.
- **Performance review, no change needed:** Neon is in `us-east-1` and Vercel's default region is `iad1` (assumed, since `vercel.json` sets no region); foreign keys used for filtering are indexed; fonts use `preconnect` and `display=swap`. CDN caching of subject and set lists was advised against, because admin edits would show up late.

### Open items

- **LinkedIn post:** drafted in chat only, not saved in the repo. It covers finishing the project, what the user learned from Claude Code, and their choice to learn new concepts through their own practice. Suggested for employers: add the live link, soften "a week" and "would have taken me months", and mention something learned without AI. The user hasn't answered. Before reusing the draft, check two claims with them: that they wrote the SQL by hand (Claude suggested that line from the project's learning goal, not from anything they said), and "first full-stack app" (Claude's wording, not theirs). A second post showing the site's features is planned.
- **No tests were written** for `lazyPage`, the two spinners or the wrapping.

### Verification

- 2026-12-12 and 13: `AppRoutes.test.tsx` (51) passed after the lazy change, then the Test, admin, Dashboard, Account and auth tests (314). After the wrapping change, the Study, Test and `AdminDashboardTables` tests passed (563). The tests for `SetPage` and `HeroFlashcard` were not rerun after it.
- 2026-12-15, on `8a1017c` with only context files changed: client `npx tsc -p .`, `npm run lint` and `npm run build` pass. Server checks were not rerun.
