# Set: SWE Handbook: Build and Design Decisions
Description: Deep-dive answers on SWE Handbook: what it is, how I built it, the stack, the schema, scoring, file structure, the hardest part, a real bug, a mistake and what I'd improve.

Q: Tell me about SWE Handbook. What is it, and why did you build it?
A: SWE Handbook is a full-stack flashcard app I built to prepare for my own junior developer interviews. Study Mode uses Leitner spaced repetition, Test Mode records every answer, and a dashboard shows which topics need more work. It's React and TypeScript, Express 5, and PostgreSQL with raw SQL on Vercel and Neon. I built it because other tools didn't connect studying with honest self-assessment.

Q: Walk me through how you built SWE Handbook from scratch.
A: I planned with a README and a phased roadmap, then built frontend-first in React against mock data and TypeScript interfaces. Then I wrote an API design document and built the Express backend with SQL migrations and cookie-based JWT auth. I replaced every mock with a real call through one apiClient file, imported my 1,300+ flashcards with a script, and deployed on Vercel with Neon.

Q: Why did you build SWE Handbook frontend-first, and what was the trade-off?
A: The pages decide what data they need, so building them first showed me the real shape of the data before I designed tables. The trade-off is that the API has to match what the front end already assumes. I handled that by writing the API design document from the TypeScript interfaces the pages already used, and by sending every call through one file.

Q: Why did you use raw SQL with the pg library instead of an ORM?
A: Writing SQL by hand was a deliberate learning goal: joins, CTEs, aggregates, views and transactions. It also suited the dashboard and admin analytics, which are aggregate queries. Every query is parameterized with $1, $2 and so on, so user input can't become SQL. The trade-off is no generated types or automatic migrations.

Q: Why did you choose each technology in SWE Handbook's stack?
A: React with TypeScript, because the types catch mismatches between the API and the UI. Vite for a fast dev server and build, and React Router 7's loaders so a missing subject becomes a 404 page instead of a half-loaded screen. Tailwind for consistent design. Express 5 is small and handles async errors. PostgreSQL fits relational data and analytics. Vitest, React Testing Library and Supertest for tests, Vercel for hosting and Neon for the database.

Q: Walk me through SWE Handbook's database schema.
A: Users have a role, student or admin. Subjects contain sets, which contain flashcards, and subjects and sets are draft or published. A finished test is a test_sessions row plus one test_responses row per question with its grade. Deleting a set only sets set_id on old tests to NULL, so students keep their history.

Q: Why do subjects and sets have both an id and a slug?
A: The id never changes, so test history and foreign keys use it. The slug is the readable part of the URL, made from the name, like /study/javascript/closures. Renaming a set changes its slug and URL but not its id, so nothing breaks, and I decided not to add redirects, so an old URL returns a 404.

Q: How are test scores calculated in SWE Handbook, and why did you use SQL views?
A: A test's score is the average of its answers: grade 4 is 100%, 3 is 80%, 2 is 60%, 1 is 40%, and a timed-out question is 0%. That rule lives in a SQL view, test_scores. Views store no data, so the dashboard, track record panel and admin analytics all read from the same rule and can't disagree.

Q: How did you organize SWE Handbook's files, and why?
A: The client is organized by feature: auth, study, test, dashboard, account and admin each have their own components, pages, services and tests, and only apiClient.ts calls fetch. The server is split into routes, controllers and models, where models hold the SQL. Organizing by feature keeps everything for one part of the app in one place.

Q: What was the hardest part of building SWE Handbook?
A: The dashboards. Each number sounds simple but has edge cases: a student can retake a test, so "mastered" comes from the latest test only while "questions answered" counts every attempt. I put the scoring rules in SQL views and wrote tests against known data, where I worked out the expected totals by hand first.

Q: Tell me about a challenging bug you fixed in SWE Handbook.
A: After deploying to Vercel, every API request failed with "Cannot use import statement outside a module", even though my server's package.json has "type": "module". A root package.json didn't fix it, so I ran the Vercel build locally and inspected the function. Vercel had used my old compiled dist/ output, away from package.json. Deleting dist/ in the build step fixed it. The lesson: reproduce the platform's build and read what it ships.

Q: Tell me about a mistake you made while building SWE Handbook. What did you learn?
A: I installed the Vercel CLI inside the project instead of globally, and the repo root had no .gitignore, so my next commit included 7,119 node_modules files. I caught it before pushing because git status showed them. I removed them with git rm --cached, added a root .gitignore, and amended the commit. I learned to check what's staged before committing.

Q: What would you improve in SWE Handbook?
A: First, rate limiting is in memory, and on Vercel every instance keeps its own counts, so I'd move it to a shared store like Redis. Second, the main JavaScript bundle is about 580 kB, so I'd split heavy routes like the admin pages into chunks loaded on demand. Feature-wise, I'd add private student sets and custom study sessions from their weakest cards.

Q: Show me a piece of SWE Handbook code you're proud of, and why.
A: The Leitner study logic in leitner.ts. It's plain functions with no React, and the rules are constants: a Box 1 card is drawn 3 times as often as a Box 3 card, and a Box 2 card twice as often. Randomness is passed in as a parameter, so tests can check exactly which card comes next. Keeping the rules out of the UI made them easy to test.
