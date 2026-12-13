# Session Recap

_Last updated: 2026-12-12 (night)_

Stable facts and domain rules are in [project-overview.md](project-overview.md). It covers the card content pipeline, the subject slug list and `npm run import-content`. The API design is in [api-design.md](../../docs/devnotes/api-design.md). Older recaps are in [history.md](history.md), oldest first. The last two entries are from today's content sessions, and their DSA brief and import notes still apply. Testing per phase is in [testing-plan.md](testing-plan.md).

## Where things stand

The app is built and connected end to end. Recent commits, newest first:
- `d7f69bf`: root `package.json` so Vercel treats the server as ES modules.
- `e105f63`: the import script.
- `a4058cb`: Vercel analytics.

So the user has started deploying on **Vercel**. Confirm before assuming the host. This session was **content only**: quizlet-transformer agents plus Claude-written SQL/PostgreSQL cards. No app code changed.

**Uncommitted when written:**
- The deletion of the stray `client/src/features/auth/pages/AuthPages.test 2.tsx`. Git shows it as ` D`; the user deleted it.
- `.claude/contexts/*`.
- `docs/` is git-ignored.

**Next steps, in order:**
1. **Fix the client build.** `client/src/App.tsx:4` imports `{ Analytics } from "@vercel/analytics/next"`, the Next.js entry, so Vite fails: MISSING_EXPORT for `useParams`, `usePathname` and `useSearchParams` from `next/navigation`. For a Vite React app it should be `@vercel/analytics/react`. This hasn't been proposed to the user yet, so propose it and get their approval first.
2. **First real import run.** Local Postgres.app first, then Neon. Always dry-run first, then `-- --write`. The user publishes from the admin pages. The full commands are in the previous history.md entry. Before running, settle the **personal-subject question** (Open items): `behavioral` is personal but isn't in the script's `PERSONAL` list.
3. **The user's review items** from the new subjects (Open items).
4. **DSA cards: done** (11 sets, 143 cards). The user still has to decide whether to trim the 6 added cards listed in `data-structures-and-algorithms/_subject.md`.
5. **Deployment** checklist (below), then Phase 13 QA. Ask first, per testing-plan.md.

## Content in `docs/research/` (git-ignored): 1,771 cards, 21 subjects

| Subject | Sets | Cards | Notes |
|---|---|---|---|
| javascript | 17 | 307 | |
| data-structures-and-algorithms | 11 | 143 | quizlet-transformer agent 2026-12-12; set 11 "Solving Coding Interview Problems" written new |
| react | 14 | 204 | |
| mongodb | 11 | 139 | |
| express | 9 | 128 | |
| nodejs | 7 | 100 | |
| web-fundamentals | 6 | 94 | |
| typescript | 15 | 165 | Written by Claude 2026-12-12 (see `typescript/_subject.md`) |
| sql | 5 | 88 | **Rebuilt this session** (see below) |
| developer-tools | 5 | 57 | |
| behavioral | 6 | 46 | **Personal**, this session |
| fullstack | 4 | 44 | This session |
| swe-fundamentals | 3 | 38 | This session |
| employment-history | 4 | 37 | **Personal**, this session |
| database-concepts | 2 | 32 | Theory only |
| project-deep-dive | 2 | 30 | **Personal** |
| swe-vocabulary | 2 | 25 | |
| css | 2 | 26 | |
| html | 1 | 25 | |
| workflow-and-testing | 4 | 31 | "Tooling, Workflow and Testing"; set 04 (12 practical testing cards) added by Claude 2026-12-12 |
| devops | 1 | 12 | |

`postgresql/` is empty. The javascript `_belongs-elsewhere.md` TypeScript card moved into typescript set 01. Raw files saved this session:
- `raw/fullstack/full-stack-interview-questions.md`
- `raw/swe-fundamentals/swe-interview-questions.md`
- `raw/workflow-and-testing/01-workflow.md` and `02-testing.md`
- `raw/behavioral/behavioral-questions.md`
- `raw/employment-history/employment-history.md`
- `raw/data-structures-and-algorithms/14-…`

These raw files lack the `// Title` first line; they start straight with cards.

**SQL subject**, written by Claude, not from Quizlet, for a junior full-stack JS interview:
- 01 SQL Syntax Basics (29): "how do you do X" cards, as the user asked.
- 02 Joins, Pagination and SQL in a Backend (11): the old set 01, renamed. Its SELECT card moved to 01.
- 03 PostgreSQL Basics, Data Types and Constraints (18).
- 04 Using PostgreSQL from Node.js (16).
- 05 PostgreSQL Querying and Performance (14).

The 3 SQL cards from `swe-fundamentals/_belongs-elsewhere.md` moved into 01. `sql/_subject.md` lists the overlaps kept on purpose and the version facts to double-check: `gen_random_uuid` in PG13, `uuidv7()` in PG18, identity columns in PG10.

## Decisions and their reasons

- **PostgreSQL cards live in `sql/`, not `postgresql/`** (user: "I only have one set in sql"). Theory stays in database-concepts.
- **Personal subjects keep the user's own words** (behavioral, employment-history, project-deep-dive). The user said "I just wanna practice speaking to my own experience".
  - Agents may only flatten an answer to one line, fix typos, and trim when it's over 1000 characters.
  - They don't cut, merge, add or fact-check, and they don't drop cards that duplicate other subjects. Overlaps are only listed in `_subject.md`.
  - Trims of personal answers need the user's approval. Claude drafted the 3 behavioral trims and the user approved them.
  - The ReServe conflicting-requirements story now has the same text in behavioral/03 and employment-history/03.
- **Subject placement for mixed lists:**
  - General full-stack list: a new `fullstack` subject for cross-layer topics. Cards other subjects own were cut.
  - "swe interview questions": DSA cards went to raw DSA and the rest to a new `swe-fundamentals`.
  - "workflow" set plus testing: a new `workflow-and-testing` subject, which owns testing.
  - Agents can't write to other folders, so they put misplaced cards in their own `_belongs-elsewhere.md`.
- Everything in the earlier recaps' decisions still applies: no duplicate questions across subjects, each subject in its own folder, junior-interview standard, bulk import. The `flashcard-content-rules` memory holds these.

## Open items

- **Import questions still unanswered** (from the earlier recap): where personal subjects live (keep local, publish, or a "private to creator" feature), set order (admin lists sort sets alphabetically), and whether to import the other sessions' subjects. **New:** add `behavioral` to `PERSONAL` in `server/scripts/importContent.ts`? Ask first.
- **The user's review items**, each logged in its subject's `_subject.md`:
  - **fullstack:**
    - The languages card claims "getting comfortable with SQL and TypeScript". Remove it if untrue.
    - The "project you're proud of" card is a template.
    - Set 02 repeats auth cards on purpose.
    - Its "advantages of unit tests" card overlaps workflow-and-testing. Claude suggested cutting it, and the user hasn't decided.
  - **swe-fundamentals:**
    - The "mistake you shipped" card has an invented example.
    - Its "stuck for hours" card overlaps fullstack's "when you get stuck". Pick one.
  - **workflow-and-testing:** set 02 has only 3 cards. Claude suggested merging it into set 01, and the user hasn't decided.
  - **behavioral:**
    - The five-words card is in second person.
    - The company card is a template.
    - The odd "outside of COVID" wording.
    - The near-duplicate pairs.
  - **employment-history:**
    - The director's quote was cut from the proudest-accomplishment answer.
    - "user-adult" was changed to "older-adult", which is a guess. Confirm it.
    - Timelines don't match across cards.
    - The 7 "How did you…" cards give takeaways, not the actual how.
    - "Why this company" holds a template.
  - **`_belongs-elsewhere.md` files are cleared** (2026-12-12): 25 cards were already covered in their target subjects and 6 were moved in (logged in each target's `_subject.md`). The DFS/BFS card is now DSA set 07's first card, so every `_belongs-elsewhere.md` is empty.
- **Carried over:**
  - fullstack set 03 overlaps devops (Docker, CI/CD).
  - The agents' unsure items in each `_subject.md`.
- **Deployment checklist:**
  - Host: Vercel commits have started; confirm the plan for the Express server.
  - Production env vars: `NODE_ENV`, a new `JWT_SECRET`, `DATABASE_URL`, `CLIENT_ORIGIN`, `BREVO_SMTP_LOGIN`, `BREVO_SMTP_KEY`, `EMAIL_FROM` and `VITE_API_URL`.
  - `trust proxy`.
  - One site for the cookies, maybe `swehandbook.diapr.org`.
  - Neon `sslmode`.
  - README.
  - `npm run create-admin` on Neon. Never run the seed there.
  - Rate limiting by user.
- **Untested:** `importContent.ts`, plus the client list in history.md.

## Working with this user

- They paste Quizlet sets mid-task and say "send an agent".
  - Save the paste word for word to `docs/raw/<slug>/`.
  - Decide the subject, and say why in one line.
  - Brief one `quizlet-transformer` agent tightly and run it in the background: write folders, known errors, overlaps with named subjects, and the rules for personal subjects.
  - Report briefly: sets and counts, cuts, main fixes, and what needs their decision.
- When a new subject appears or finishes while agents run, tell the running agents with SendMessage so they check it for overlap.
- **Agents can hit the weekly rate limit.** Resume them with SendMessage rather than starting new ones, and check what's on disk first. A resumed agent wouldn't run Bash after a declined call; Claude then ran the length check itself.
- Agent-created `_subject.md` files can be missing when an agent stops early. Check for them.
- They commit themselves: write the commit message, and don't run git add or commit. Ask before deciding things that are theirs. Use the memory files: `flashcard-content-rules`, `review-piece-by-piece`, `tests-only-on-request`, `user-does-browser-checks` and `keep-auth-tests`.
- Everything in earlier recaps' "Working with this user" still applies.

## Verification status

2026-12-12 night:
- `client/`: `npx tsc -p .` passes and `npm run lint` passes. **`npm run build` fails** on the `@vercel/analytics/next` import (next step 1).
- `server/`: `npx tsc --noEmit -p .` passes.
- No tests were run.
- Every set file in `docs/research/` passes the limits check, with no duplicate questions across subjects.
