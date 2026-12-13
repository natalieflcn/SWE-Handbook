# SWE Handbook

**Live site:** [swe-handbook.vercel.app](https://swe-handbook.vercel.app)

SWE Handbook is a flashcard app for software engineering interview prep. It combines Leitner spaced-repetition study sessions with timed, self-graded tests, and keeps a record of every test so you can see which topics need more work.

I built it to prepare for my own junior full-stack interviews. It's a full-stack TypeScript project: React on the front end, and an Express REST API over PostgreSQL written in raw SQL, with no ORM.

## Features

### Guests

- **Study** any published flashcard set without an account, using Leitner study sessions.
- **Resources:** a curated list of documentation, tutorials and job boards.

Guest progress isn't saved.

### Students (signed in)

- **Study Mode:** Leitner sessions. Cards you graded low in your latest test come back sooner (see [the Leitner system](#spaced-repetition-the-leitner-system)). Study sessions don't affect test scores.
- **Test Mode:** a shuffled pass through a set, where each card appears once. You reveal the answer when you're ready or when the timer runs out (30, 60 or 90 seconds a card), then grade yourself. Each set has a Track Record panel and a paginated test history.
- **Dashboard:** your overall average, questions answered and mastered, strongest and weakest subject, sets that need review, mastered sets, a subject overview, test and study streaks, and activity calendars.
- **Account settings:** change your name, email or password, or delete your account. Forgotten passwords are reset through an emailed link.

**Self-grading scale:**

| Grade | Label      | Meaning                                                       |
| ----- | ---------- | ------------------------------------------------------------- |
| 1     | Don't Know | I can't explain the concept.                                  |
| 2     | Shaky      | I understand it but can't recall it reliably.                 |
| 3     | Almost     | I know it but don't yet explain it in proper technical terms. |
| 4     | Mastered   | I can explain it accurately in proper technical terms.        |

### Admins

- **Content management:** content is organized as subjects, which contain flashcard sets, which contain cards. Admins create, edit, publish, unpublish and delete all three. New content starts as a draft, which only admins can see, and publishing makes it public. Each list can be searched, sorted and paged.
- **Users:** a list of students and admins, and each student's profile with their activity and test history.
- **Admin dashboard:** student totals, the platform-wide average score, popular sets, sets students struggle with, the most-missed questions, the most active and newest students, and how many cards each admin has created.

Every permission is enforced on the server, not just hidden in the UI.

## Spaced repetition: the Leitner system

Study Mode uses an adapted Leitner system. Each grade puts the card in a box, and lower boxes come back sooner:

- **Grade 1 → Box 1:** drawn 3 times as often as a Box 3 card.
- **Grade 2 → Box 2:** drawn twice as often as a Box 3 card.
- **Grade 3 → Box 3:** comes back last.
- **Grade 4:** mastered; it doesn't come back this session.

After each answer, the next card is drawn at random from the remaining cards, weighted by box. The card you just answered is skipped unless it's the only one left. Each card can be answered at most 3 times a session, and the session ends when every card is mastered or has reached that limit.

When you're signed in, each card starts in the box that matches your latest test grade for it, with grade 4 placed in Box 3. For guests, and for cards you haven't been tested on, every card starts in Box 1.

## Tech stack

| Area      | Tools                                                                                                  |
| --------- | ------------------------------------------------------------------------------------------------------ |
| Front end | React 19, TypeScript, Vite, React Router 7 (data router with loaders), Tailwind CSS 4, React Hook Form |
| Back end  | Node.js 22, Express 5, TypeScript, REST API under `/api/v1`                                            |
| Database  | PostgreSQL with raw, parameterized SQL through `pg`, and plain-SQL migrations                          |
| Auth      | JWT in an `httpOnly` cookie, bcrypt password hashing, role-based access (student / admin)              |
| Security  | Helmet, rate limiting on the API, login and password resets, server-side input validation              |
| Email     | Nodemailer, with Brevo in production and Mailtrap in development                                       |
| Testing   | Vitest and React Testing Library (client), Vitest and Supertest against a test database (server)       |
| Hosting   | Vercel (front end and API as one project), Neon (PostgreSQL)                                           |

## Project structure

```
client/          React app (Vite)
  src/features/  one folder per feature: auth, study, test, dashboard, admin, …
  src/services/  apiClient.ts, the only place that calls fetch
server/          Express API
  routes/ controllers/ models/   request → handler → SQL
  migrations/    numbered .sql files
  scripts/       migrate, seed, create-admin, import-content
  test/          API tests (Supertest)
docs/devnotes/   roadmap and API design
vercel.json      deploys client/ and server/ as one Vercel project
```

## Running it locally

You need **Node.js 22** (there's an `.nvmrc`) and **PostgreSQL**. I use Postgres.app on macOS.

**1. The API**

```bash
cd server
npm install
cp .env.example .env    # set DATABASE_URL and JWT_SECRET (openssl rand -hex 32)
npm run migrate         # create the tables
npm run seed            # optional: sample content and two demo logins
npm run dev             # http://localhost:3000
```

**2. The front end**, in a second terminal:

```bash
cd client
npm install
npm run dev             # http://localhost:5173
```

In `client/.env`, set `VITE_API_URL=http://localhost:3000/api/v1` for local development.

### Useful scripts

| Where     | Command                  | What it does                                                                                 |
| --------- | ------------------------ | -------------------------------------------------------------------------------------------- |
| `server/` | `npm run create-admin`   | Adds an admin account. Sign-up only ever creates students.                                   |
| `server/` | `npm run import-content` | Validates the flashcard markdown files and imports them as drafts. Add `-- --write` to save. |
| `server/` | `npm test`               | Runs the API tests against a separate `handbook_test` database.                              |
| `client/` | `npm test`               | Runs the front-end tests.                                                                    |
| `client/` | `npm run build`          | Type-checks, then builds for production.                                                     |

## Deployment

The app runs on Vercel as one project with two services, defined in `vercel.json`:

- `/api/*` goes to the Express server. Vercel compiles its TypeScript.
- Every other path goes to the React app, and unknown paths fall back to `index.html` so client-side routes work on refresh.

The front end and the API share one domain, so the login cookie works without cross-site settings.

The production database is on Neon. The server reads these environment variables, which are set in Vercel: `DATABASE_URL`, `JWT_SECRET`, `CLIENT_ORIGIN`, `BREVO_SMTP_LOGIN`, `BREVO_SMTP_KEY` and `EMAIL_FROM`. The client reads `VITE_API_URL`, which is `/api/v1` in production.

## Future ideas

- Custom study sessions built from your weakest cards.
- Daily study goals.
- Bookmarking cards.
- Private, user-created flashcard sets.
- More test formats.
- Exporting your statistics.
