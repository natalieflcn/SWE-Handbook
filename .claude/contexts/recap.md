# Session Recap

_Last updated: 2026-12-12 (late night)_

Stable facts, domain rules, the card content pipeline, subject slugs and `npm run import-content` are in [project-overview.md](project-overview.md). The API design is in [api-design.md](../../docs/devnotes/api-design.md). Older recaps are in [history.md](history.md), oldest first; the last few entries are today's content sessions, and their import-run commands still apply. Testing per phase is in [testing-plan.md](testing-plan.md). [current-feature.md](current-feature.md) is **stale** (Phase 4 admin profiles, 2026-12-09, long since built); ignore it unless the user brings it back.

## Where things stand

The app is built, connected end to end and **deployed on Vercel** at `https://swe-handbook.vercel.app`. This session was content only (no app code), but the user committed deployment and SEO work alongside it:
- `0d517d7`: `@vercel/analytics/react` (fixes the old build failure) and `app.set("trust proxy", 1)` in production (`server/app.ts:22`).
- `ffc161c`: root `vercel.json` uses **services**: `client` (Vite, root `client`) and `server` (Express, root `server`, entrypoint `server.ts`). `/api/(.*)` is rewritten to the server service.
- `37927b0`: the client service rewrites every other path to `/index.html`, so refreshes and deep links work.
- `c5c7522`: `{swe}` favicon and Apple touch icon, SEO and Open Graph/Twitter tags in `client/index.html`, `og-image.png`, `robots.txt` (keeps /admin, /dashboard, /account, /reset-password, /unauthorized, /logout, /api/ out of search) and `sitemap.xml` (/, /study, /resources, /signup, /login). The home tab title is now "Interview Prep flashcards".

The working tree was clean when this was written (`docs/` is git-ignored).

**Next steps, in order:**
1. **Imported to Neon (2026-12-12):** all 21 subjects, 130 sets, 1,760 cards, all as drafts (user skipped the dry run and the local import). Next: publish them from the admin pages. Re-running the import skips subjects whose slug already exists, so a changed card is now edited in the admin, not in `docs/research/`.
2. **The user's review items** in the subjects' `_subject.md` files (Open items).
3. **Deployment checklist** leftovers (Open items), then Phase 13 QA. Ask first, per testing-plan.md.

## Content in `docs/research/` (git-ignored): 1,760 cards, 21 subjects

**Second pass (2026-12-12):** cards with unconfirmed facts dropped or trimmed, workflow-and-testing sets 01 and 02 merged, fullstack overlaps cut, project-deep-dive made public. Each change is logged in its subject's `_subject.md`. A backup of the folder before this pass is in the session scratchpad (temporary). Counts below are from before it: mongodb 138, express 126, fullstack 38 (sets 8/8 in 03/04), devops 13, workflow-and-testing 3 sets, project-deep-dive 29. The template cards "What do you know about our company?" (behavioral) and "Why this company over your previous non-profit world?" (employment-history) were moved out of their sets into each `_subject.md`, so they never import.

| Subject | Sets | Cards | Notes |
|---|---|---|---|
| javascript | 17 | 307 | |
| react | 14 | 204 | |
| typescript | 15 | 165 | **New this session**, written by Claude |
| data-structures-and-algorithms | 11 | 143 | **New this session**, quizlet-transformer agent |
| mongodb | 11 | 139 | |
| express | 9 | 128 | +2 moved in (set 07) |
| nodejs | 7 | 100 | +1 moved in (set 03) |
| web-fundamentals | 6 | 94 | |
| sql | 5 | 88 | Includes all PostgreSQL cards |
| developer-tools | 5 | 57 | +1 moved in (set 05) |
| behavioral | 6 | 46 | **Personal** |
| fullstack | 4 | 44 | |
| swe-fundamentals | 3 | 38 | |
| employment-history | 4 | 37 | **Personal** |
| database-concepts | 2 | 32 | Theory only |
| workflow-and-testing | 4 | 31 | **New set 04** (12 cards) by Claude |
| project-deep-dive | 2 | 30 | **Personal** |
| css | 2 | 26 | +2 moved in (set 01) |
| html | 1 | 25 | +4 accessibility cards by Claude |
| swe-vocabulary | 2 | 25 | |
| devops | 1 | 12 | |

`postgresql/` stays empty. **Every `_belongs-elsewhere.md` is now empty**: 25 cards were already covered in their targets and 6 were moved in. Each target's `_subject.md` logs what moved.

### What this session added
- **typescript (15 sets):** 01 Fundamentals and Tooling, 02 Inference and Annotations, 03 Unions, Literal Types and Enums, 04 any/unknown/never/void, 05 Objects, Arrays and Tuples, 06 Interfaces, Type Aliases and Intersections, 07 Functions, 08 Narrowing and Type Guards, 09 Data from Outside (APIs, JSON, Zod), 10 Generics, 11 Utility Types, 12 React: Props, State and Hooks, 13 React: Events and Reusable Components, 14 Node and Express, 15 Common Errors and Fixes.
  - Facts verified: TS 7.0 (Go compiler) released 2026-07-08; TS 6.0 made `strict` default; Node type stripping default since 22.18/23.6; `@types/react` 19.3.3 (installed) deprecates `FormEvent` for `SubmitEvent`, useRef needs an argument, `ChangeEvent.target` is typed as the element. Inference claims were compiled with TS 6.0.3 `--strict`. Details in `typescript/_subject.md`.
- **data-structures-and-algorithms (11 sets):** Big O, linked lists, stacks and queues, hash tables, recursion, trees and BSTs, traversal and tree problems, heaps, graphs, sorting and searching, and a new set 11 "Solving Coding Interview Problems" (approach, frequency counting, two pointers, sliding window, Sets, recursion vs loops). The agent fixed the known raw errors (Big O as an upper bound, O(n) shift/unshift, quicksort O(log n) space, 0-based heap formulas) and wrote the 4 empty answers. It added 33 cards of its own; **the user chose to keep all of them**.
- **workflow-and-testing set 04 "Testing React Apps and Express APIs"** (12): Supertest, test database, data fetching (mocked fetch / MSW), forms, providers and custom render, renderHook, fake timers, what not to test, flaky tests, TDD (honest junior answer), snapshots, automated a11y checks.
- **html set 01** +4 after the ARIA card: modal dialogs, live regions and field errors, SPA route changes, icon-only buttons.

## Decisions and their reasons

- **"Junior" means landing a first developer job** (user, this session). So: fundamentals and explaining your own code over formal system design, advanced DSA (DP, hard graphs) or newest-feature trivia. Saved in the `flashcard-content-rules` memory. This is why Claude dropped its system design set idea and scaled React 19, OAuth and a11y down to a few cards.
- **Gap list the user accepted:** DSA, testing, accessibility (all done). Not taken up yet: 1–2 React 19 cards, 1 OAuth ("sign in with Google") card in web-fundamentals, 3–4 "build a simple feature end to end" cards. Offer once; don't push.
- **The version-control card was not moved to developer-tools**: swe-vocabulary 01 already asks "In plain terms, what is version control, and why do teams use Git?". Lesson: when checking a card for duplicates, search **every** subject, not just the target.
- **TypeScript/React typing cards live in typescript**, not react; react keeps the concepts (react set 03 defaults and PropTypes, set 07 refs). Overlaps kept on purpose are listed in `typescript/_subject.md`.
- **The DSA hash-vs-password-hashing card stays in DSA** (it's about hash tables); web-fundamentals keeps hashing vs encryption and bcrypt.
- Earlier decisions still apply: PostgreSQL cards in `sql/`; personal subjects keep the user's own words (agents only flatten, fix typos, trim over 1000 chars with approval); no duplicate questions across subjects; each subject in its own folder; bulk import.

## Open items

- **Import:** project-deep-dive is public (user's call); employment-history and behavioral are public too (user's call); `PERSONAL` in `server/scripts/importContent.ts` is now empty, so every subject imports. "older-adult" in employment-history is confirmed as intended. Still open: set order (admin lists sort sets alphabetically).
- **The user's review items**, each logged in its subject's `_subject.md`:
  - behavioral: five-words card in second person; company card is a template; "outside of COVID" wording; near-duplicate pairs.
  - employment-history: director's quote cut from the proudest-accomplishment answer; timelines don't match; 7 "How did you…" cards give takeaways, not the how; "Why this company" is a template.
- **Deployment checklist leftovers** (host is Vercel for both client and server; `trust proxy` is done):
  - Production env vars on Vercel: `NODE_ENV`, a new `JWT_SECRET`, `DATABASE_URL`, `CLIENT_ORIGIN`, `BREVO_SMTP_LOGIN`, `BREVO_SMTP_KEY`, `EMAIL_FROM`. With `/api` on the same origin, check whether `VITE_API_URL` and the cross-site cookie concern still apply before raising them.
  - Neon `sslmode`; README; `npm run create-admin` on Neon (never run the seed there); rate limiting by user.
  - The build warns that a chunk is over 500 kB; code splitting is optional.
- **Untested:** `importContent.ts`, plus the client list in history.md.

## Working with this user

- They paste Quizlet sets mid-task and say "send an agent": save the paste word for word to `docs/raw/<slug>/`, pick the subject (one line why), brief one `quizlet-transformer` agent tightly in the background (write folders, known errors, overlaps with named subjects, personal-subject rules), then report briefly: sets and counts, cuts, main fixes, decisions needed.
- They also ask Claude to **write subjects from scratch** (sql, typescript, testing). Do it in the main thread: check existing cards for overlap first, verify fast-moving version facts (web search or the installed packages), compile TypeScript claims when unsure, run the limits/duplicates check, and write `_subject.md`.
- Limits/duplicates check: a small Node script (rewrite it if the scratchpad is gone) that reads every `docs/research/*/NN-*.md`, checks name ≤60, description ≤200, question ≤300, answer ≤1000, ≤30 cards a set, and flags identical questions across all subjects.
- When a subject appears or finishes while agents run, SendMessage the running agents so they check it for overlap. Agents can hit the weekly rate limit: resume with SendMessage, check what's on disk first, and check that `_subject.md` exists.
- They commit themselves, sometimes in parallel with the session: re-read `git status` and the files before overwriting anything. Write commit messages if asked; never run git add or commit. Ask before deciding things that are theirs.
- Memory files: `flashcard-content-rules`, `review-piece-by-piece`, `tests-only-on-request`, `user-does-browser-checks`, `keep-auth-tests`.

## Verification status

2026-12-12 late night:
- `client/`: `npx tsc -p .`, `npm run lint` and `npm run build` all pass (the build warns about a >500 kB chunk).
- `server/`: `npx tsc --noEmit -p .` passes.
- No tests were run (content-only session).
- Every set file in `docs/research/` passes the limits check, with no duplicate questions across subjects.
