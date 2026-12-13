# Session Recap

_Last updated: 2026-12-12 (evening)_

Stable facts and domain rules are in [project-overview.md](project-overview.md), which covers the card content pipeline and the new `npm run import-content`. The API design is in [api-design.md](../../docs/devnotes/api-design.md). Older recaps are in [history.md](history.md). The previous one, from the content session earlier today, is the last entry there, and its DSA instructions still apply. Testing per phase is in [testing-plan.md](testing-plan.md).

## Where things stand

The app is built. The last commit is `74d6d71`, unless the user has since committed the import script. This session was mostly **content work**: Claude ran `quizlet-transformer` agents over the user's pasted Quizlet sets, made a few cross-subject edits itself, and wrote one piece of code, the **import script**.

**Uncommitted when written:**
- `server/scripts/importContent.ts` (new) and `server/package.json` (the `import-content` script).
- `.claude/contexts/project-overview.md`.
- Claude gave the user a commit message. They commit themselves.

**Next steps, in order:**
1. **Delete the stray file `client/src/features/auth/pages/AuthPages.test 2.tsx`.** It's untracked, looks like a Finder duplicate, and imports the deleted `mockUsersApi`. It's why `tsc` and `build` fail. Ask before deleting, since it isn't Claude's file.
2. **First real import run.**
   - Start Postgres.app, then from `server/` run `DATABASE_URL="postgresql://user@localhost:5432/handbook" npm run import-content -- --write`. The local database already holds the seed's subjects, and the script skips any subject whose slug or name the seed uses.
   - Then Neon, which `server/.env` points at: dry run first (`npm run import-content`), then `-- --write`.
   - The user publishes subjects from the admin pages.
   - The dry run so far reached only the parse and validation stage. Every file in `docs/research/` passes. The database step was never reached because local Postgres was down.
3. The three import questions the user hasn't answered (see Open items).
4. **DSA cards:** the raw files are in `docs/raw/data-structures-and-algorithms/`. Start the agent only when the user says so; the brief is in the history.md entry.
5. **Deployment** (checklist below), then Phase 13 QA (ask first, per testing-plan.md).

## Content in `docs/research/` (git-ignored), 1,365 cards in 19 subjects

| Subject | Sets | Cards | Made by |
|---|---|---|---|
| javascript | 17 | 307 | this and earlier sessions; set 17 "Common Interview Coding Patterns" is new |
| react | 14 | 204 | earlier |
| mongodb | 11 | 139 | earlier |
| express | 9 | 126 | set 09 "Fixing Broken Express Handlers" is new (scenario cards) |
| nodejs | 7 | 99 | set 06 Backend Practices; set 07 "Async Patterns in Node Services" is new |
| web-fundamentals | 6 | 94 | earlier |
| developer-tools | 5 | 56 | earlier |
| database-concepts | 2 | 32 | **theory only** now |
| sql | 1 | 12 | **new this session**: practical SQL, all 4 joins |
| html | 1 | 21 | this session |
| css | 2 | 24 | this session |
| devops | 1 | 12 | this session: deploying, CI/CD, Docker, health checks (moved from nodejs 06), cloud hosting |
| swe-vocabulary | 2 | 25 | this session: plain-English jargon |
| project-deep-dive | 2 | 30 | this session: **personal** |
| fullstack | 4 | 44 | **another session** (Claude only shortened its subject description, 205 → under 200) |
| swe-fundamentals | 3 | 38 | another session |
| behavioral | 6 | 46 | another session |
| employment-history | 4 | 37 | another session; **personal** |
| workflow-and-testing | 3 | 19 | another session |

`postgresql/` and `typescript/` are empty. **Other Claude sessions write to `docs/` at the same time**, so don't assume a folder you didn't make is yours, and don't edit their subjects beyond small fixes the user approves.

Raw files saved this session:
- `raw/nodejs/05-nodejs-interview-questions.md`
- `raw/javascript/14-javascript-interview-questions.md`
- `raw/express/09-express-interview-questions.md`
- `raw/html/01-…`, `raw/css/01-…`, `raw/database-concepts/03-…`, `raw/devops/01-…`, `raw/swe-vocabulary/01-swe-jargon.md`
- `raw/project-deep-dive/01-project-interview-questions.md`

## Code architecture (as built this session)

`server/scripts/importContent.ts` (`npm run import-content`):
- **What it reads:** `docs/research/<slug>/_subject.md` (`# Subject:`, `Description:`) and the `NN-*.md` set files (`# Set:`, `Description:`, `Q:`/`A:` lines). It skips `_belongs-elsewhere.md` and empty folders. The set slug is the file name without `NN-`.
- **Checks:** names 60 characters, descriptions 200, questions 300, answers 1000, at most 30 cards a set, duplicate set names. It counts characters as Postgres does (`[...text].length`) and lists every problem before exiting 1.
- **Insert:** one transaction, everything as `draft`, `created_by` = the lowest-id admin. Subjects whose slug or lowercased name already exists are skipped.
- **Dry run:** without `--write` it runs every insert, then rolls back, so the database's constraints are checked too.
- **Choosing subjects:** slugs given on the command line import only those. With none, it imports everything except `PERSONAL = ["project-deep-dive", "employment-history"]`.
- **Where it runs:** on the user's machine only, because `docs/` is git-ignored. It uses `import.meta.dirname` and runs through `tsx`.
- **Tests:** none yet, so it's on the untested list.

## Decisions and their reasons

- **No duplicate questions across subjects** (user, 2026-12-12). This **reverses** the earlier "duplicates across subjects are fine" note in history.md. Keep one copy in the subject that owns the topic, and fold the other copy's extra detail into it.
  - Done today: callback-async kept in javascript 09, semver in nodejs 04, 401 vs 403 in web-fundamentals 04, dependencies vs devDependencies in nodejs 04.
  - `grep -h "^Q: " docs/research/*/[0-9]*.md | sort | uniq -d` prints nothing. It also prints nothing when case and punctuation are ignored.
- **Each subject's cards live in its own folder** (user). A Node.js interview list's web or Express cards aren't copied into nodejs; they're placed in, or cut against, their own subject. The user also rejected moving more cards into nodejs: only the signup/login card moved there, from web-fundamentals, into nodejs set 06.
- **database-concepts is theory; SQL is its own subject** (user). Practical SQL went to `sql/`, including the old database-concepts set 03, the credentials card and the join card, rewritten to cover INNER, LEFT, RIGHT and FULL. It also has an added "users who never placed an order" card. The user wants all 4 join types covered.
- **Every card must fit a modern junior developer interview** (user). Tell every agent this, along with the modern defaults: async/await, ESM, Express 5, Zod, `fs/promises`, `structuredClone`, WCAG 2.2.
- **New subjects:** html, css, sql, devops ("Deployment and DevOps"), swe-vocabulary (short plain-English definitions, about 200–450 characters), and project-deep-dive. In the user's words, project-deep-dive is "strictly for me".
- **Project deep dive format:**
  - The user's own words are kept. Answers of 1000 characters or fewer stay word for word, apart from typo fixes.
  - Only the 7 answers over 1000 characters were trimmed, into inline `•` points, keeping every fact in order.
  - Answers display as one plain-text line, so real line breaks and bullets don't render.
  - These cards are not fact-checked or deduplicated. Two cards still hold template text that the user should fill in (see its `_subject.md`).
- **Bulk import instead of typing cards into the admin pages:** 1,365 cards is too many by hand. Claude recommended the script and the user said "yes, write the script".
- **Ownership when agents run in parallel:** give each agent the folders it may write to. Tell it to put cards that belong to a busy folder in its own `_belongs-elsewhere.md`, and fold those in afterwards.

## Open items

- **Unanswered import questions:**
  1. Where personal subjects live. Drafts are admin-only, admins can't open Study pages, and published content is public. Options: keep them local, publish them, or build a "private to creator" feature later.
  2. Set order. Admin lists sort set names alphabetically, so the file-number study order is lost. Prefixing names with numbers was offered and not decided.
  3. Whether to import the other sessions' subjects, which Claude hasn't reviewed.
- **Overlap to review:** fullstack set 03 (Docker, CI/CD, deploy, env vars) overlaps devops. The question wording differs, so the duplicate check passes.
- **Agents' unsure items**, logged in each `_subject.md`:
  - express-mongo-sanitize status
  - body-parser `err.type` names
  - Mongoose default `maxPoolSize` of 100
  - Atlas IP access wording in devops
  - the `prefers-reduced-motion` card's two answers
  - WCAG contrast wording
  - `:user-invalid` support
- **Deployment checklist** (carried over; nothing has been decided yet):
  - Pick a host: Render or Railway run `server.ts` as is, while Vercel would need a serverless setup.
  - Production environment variables: `NODE_ENV=production`, a new `JWT_SECRET`, `DATABASE_URL`, `CLIENT_ORIGIN`, `BREVO_SMTP_LOGIN`, `BREVO_SMTP_KEY`, `EMAIL_FROM`, and `VITE_API_URL` for the client.
  - Turn on `trust proxy`.
  - Serve the frontend and API from one site for the cookies, maybe `swehandbook.diapr.org`.
  - The `sslmode=verify-full` question for the Neon connection string.
  - Write the README.
  - Run `npm run create-admin` on Neon. Never run the seed there.
  - Carried over: rate limiting by user, and the small items in the history.md entry.
- **Untested:** `importContent.ts`. The earlier untested client list in history.md also still applies.

## Working with this user

- They paste Quizlet sets mid-task and say "send an agent". Save the paste word for word to `docs/raw/<slug>/NN-<name>.md` (first line `// Title`), brief one `quizlet-transformer` agent tightly, and run it in the background.
  - A tight brief covers known errors, which folders it may write to, the no-duplicates rule, the junior-interview standard, and incremental merge versus fresh build.
  - Report each result briefly: sets and counts, main fixes, cuts, and what needs their decision.
- When they send a mid-task message to a running agent, relay it with SendMessage.
- They interrupt to ask "what are you focused on?" when Claude goes quiet. Give short status lines during long work.
- They commit themselves: write the commit message, and don't run git add or commit.
- Ask before deciding things that are theirs, such as moving many cards or where personal content lives. Use defaults and state them when they say "continue everything".
- Everything from the previous recaps' "Working with this user" still applies (history.md): Claude writes and they approve; explain SQL line by line; tests and agents only when asked; they do browser checks; terse answers that recommend rather than survey.
- The memory file `flashcard-content-rules.md` holds the content rules.

## Verification status

2026-12-12 evening, `client/`:
- **`npx tsc -p .` fails, and so does `npm run build`.** The only error is in the stray untracked `src/features/auth/pages/AuthPages.test 2.tsx` (TS2307, `../mockUsersApi`). Deleting that file should make both pass, as they did this morning.
- `npm run lint` passes.

`server/`: `npx tsc --noEmit -p .` passes, including `importContent.ts`.

No tests were run.
