# Session Recap

_Last updated: 2026-12-12 (after midnight)_

Stable facts, domain rules, the card content pipeline, subject slugs and `npm run import-content` are in [project-overview.md](project-overview.md). The API design is in [api-design.md](../../docs/devnotes/api-design.md). Older recaps are in [history.md](history.md), oldest first; the last few entries describe how each subject was written, along with the deployment and SEO commits. Testing per phase is in [testing-plan.md](testing-plan.md). [current-feature.md](current-feature.md) is **stale** (Phase 4 admin profiles, 2026-12-09, long since built); ignore it unless the user brings it back.

## Where things stand

The app is built and **deployed on Vercel** at `https://swe-handbook.vercel.app` (client and server as Vercel services, `/api` on the same origin; details in history.md). This session finished the card content and **imported it all into Neon**: `npm run import-content -- --write` added 21 subjects, 130 sets and 1,760 cards, **all as drafts**. The user skipped the dry run and the local Postgres import on purpose.

**Next steps, in order:**
1. **The user publishes the drafts** from the admin pages. Nothing is live for students or guests until then.
2. **The user's remaining review items** (Open items), now edited in the admin, not in files.
3. **Deployment checklist** leftovers (Open items), then Phase 13 QA. Ask first, per testing-plan.md.

## Content: `docs/research/` is now only the source copy

Because the import skips any subject whose slug already exists, **changes to cards now happen in the admin editor**. Editing `docs/research/` no longer reaches the site. A new subject folder would still import by name (`npm run import-content -- --write <slug>`). Each subject's `_subject.md` logs every correction, cut and move.

Imported counts (sets / cards): javascript 17/307, react 14/204, typescript 15/165, DSA 11/143, mongodb 11/138, express 9/126, nodejs 7/100, web-fundamentals 6/94, sql 5/88, developer-tools 5/57, behavioral 6/45, fullstack 4/38, swe-fundamentals 3/38, employment-history 4/36, database-concepts 2/32, workflow-and-testing 3/31, project-deep-dive 2/29, css 2/26, html 1/25, swe-vocabulary 2/25, devops 1/13. `postgresql/` is an empty folder and was not imported.

### What this session changed before the import
- **Cards with unconfirmed facts (the user's call: drop them, don't verify).** Dropped 3 cards built on one: mongodb "Does next() still need to be called in Mongoose middleware?", express "Which security packages from older Express tutorials need care with Express 5?" and express set 09's large/malformed JSON body card. In 11 core cards only the unconfirmed clause was cut (maxPoolSize default, Express 5 query parser and Node 18, express-mongo-sanitize, libuv max 1024, `--watch` since 18.11, Fiber pointers, styled-components maintenance mode, `@types/react` 19.2, OWASP's Argon2id ranking, the V8 `shift` notes). The user was told and didn't object.
- **workflow-and-testing:** sets 01 and 02 merged into "Code Quality, Build Tools and Debugging" (11 cards); files renumbered 01–03.
- **fullstack:** cut "advantages of unit tests" (workflow-and-testing owns testing) and "when you get stuck" (swe-fundamentals keeps "stuck for hours"). Set 03 renamed "Rendering, Performance and Production"; its deploy, Docker and CI/CD cards were cut and "What is DevOps?" moved to devops. The SQL/TypeScript languages claim was kept, since the user builds this site with both.
- **swe-fundamentals:** "mistake you shipped" reframed as an answer structure with a labeled example.
- **Template text kept off the site:** placeholders removed from "What would you improve about Naty's Pokédex?" (the user's own sentences kept); dropped the Debí "challenging bug" card, which held only the template prompt. At the user's request, the two company-specific template cards, behavioral "What do you know about our company?" and employment-history "Why this company over your previous non-profit world?", were moved out of their sets into each `_subject.md`, so they never import.

## Decisions and their reasons

- **Every personal subject is public** (project-deep-dive, employment-history, behavioral): the user wants them on the site. `PERSONAL` in `server/scripts/importContent.ts` is now `string[] = []`, kept so a subject can be held back later. (Rejected: keeping them local or building a "private to creator" feature.)
- **"older-adult website"** in employment-history is what the user intended; it is not a guess.
- **"Junior" means landing a first developer job**: fundamentals and explaining your own code, not system design or advanced DSA. Saved in the `flashcard-content-rules` memory.
- Earlier content rules still apply: no duplicate questions across subjects (search **every** subject), each subject in its own folder, PostgreSQL cards in `sql/`, TS/React typing cards in typescript, personal subjects keep the user's own words.
- Gap ideas not taken up: 1–2 React 19 cards, an OAuth card, 3–4 "build a feature end to end" cards. Offer once; don't push.

## Open items

- **Set order:** admin lists sort sets alphabetically, not by file number. Undecided whether to change it.
- **The user's review items** (each also in its `_subject.md`), now fixed in the admin:
  - behavioral: five-words card in second person; "outside of COVID" wording; near-duplicate pairs.
  - employment-history: the director's quote was cut from the proudest-accomplishment answer; timelines don't match; 7 "How did you…" cards give takeaways, not the how.
  - project-deep-dive: the Debí bug card needs a real story to come back; the embed-vs-reference contradiction across Debí cards.
- **Deployment checklist leftovers:** production env vars on Vercel (`NODE_ENV`, a new `JWT_SECRET`, `DATABASE_URL`, `CLIENT_ORIGIN`, `BREVO_SMTP_LOGIN`, `BREVO_SMTP_KEY`, `EMAIL_FROM`; check whether `VITE_API_URL` and the cross-site cookie concern still apply with `/api` on the same origin); Neon `sslmode`; README; `npm run create-admin` on Neon if not done (the import found an admin, so one exists; never run the seed there); rate limiting by user; optional code splitting for the >500 kB chunk.
- **Untested:** `importContent.ts` (it ran successfully against Neon), plus the client list in history.md.

## Working with this user

- They make the calls quickly and want them carried out, not re-argued ("drop those cards", "no need for dry run"). Present the facts and a recommendation once, then do what they choose. "Address anything else as you see best fit" means decide and report each decision clearly.
- When they paste Quizlet sets and say "send an agent": save the paste word for word to `docs/raw/<slug>/`, brief one `quizlet-transformer` agent tightly, report sets, counts, cuts, fixes and decisions needed. When they ask Claude to write a subject: do it in the main thread, check overlap, verify version facts, run the limits/duplicates check.
- Limits/duplicates check: a small Node script that reads every `docs/research/*/NN-*.md` and checks name ≤60, description ≤200, question ≤300, answer ≤1000, ≤30 cards a set, and identical questions across subjects. Rewrite it if the scratchpad is gone.
- They commit themselves: re-read `git status` and files before overwriting. Write commit messages if asked; never run git add or commit.
- Memory files: `flashcard-content-rules`, `review-piece-by-piece`, `tests-only-on-request`, `user-does-browser-checks`, `keep-auth-tests`.

## Verification status

2026-12-12, after midnight:
- `client/`: `npx tsc -p .`, `npm run lint` and `npm run build` pass (the build warns about a >500 kB chunk).
- `server/`: `npx tsc --noEmit -p .` passes (the server has no lint script).
- `npm run import-content -- --write` against Neon: added 130 sets and 1,760 cards as drafts, no errors.
- All set files passed the limits and duplicates check before the import. No tests were run.
