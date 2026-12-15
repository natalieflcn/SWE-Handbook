# Set: SWE Handbook: Data Flow, Auth and Security
Description: Deep-dive answers on how data moves through SWE Handbook: requests end to end, saving tests, login, password resets, permissions, errors, deployment and the content import.

Q: Walk me through what happens when a student opens a study session in SWE Handbook.
A: The route's React Router loader runs before the page renders and calls a services function, which uses apiClient to fetch /api, sending the login cookie. The controller returns a 404 unless the set is published, and the model's SQL returns its cards, with a student's grades from their latest test. The loader hands the JSON to the page, and the Leitner code puts each card in a box, low grades in Box 1.

Q: How does saving a test work in SWE Handbook, from the browser to the database?
A: The test runs in the browser, and nothing is sent until it ends. Then the client makes one POST with the times and every answer. The protect middleware takes the user id from the cookie, never from the request body. The server validates and saves the test and its answers in one transaction, and the score is worked out by SQL views, not stored.

Q: How did you stop a test from being saved twice in SWE Handbook?
A: If a save worked but the response never reached the browser, a retry could save the same test twice. So test_sessions has a UNIQUE constraint on user_id plus started_at, since a student can't start two tests at the same moment. The insert uses ON CONFLICT DO NOTHING and returns the already-saved test. I put the rule in the database because it holds even if two requests arrive together.

Q: Explain the authentication flow in SWE Handbook.
A: Sign-up creates a student, never an admin, and hashes the password with bcrypt. On login, the server checks the password and sets a cookie with a signed JWT that holds only the user's id. The cookie is httpOnly, sameSite lax, and secure in production. On every protected request, the protect middleware verifies the JWT and looks the user up, and restrictTo checks the role.

Q: Why did you store the login token in a cookie instead of localStorage?
A: Any JavaScript on the page can read localStorage, so an XSS bug could steal the token. An httpOnly cookie can't be read by JavaScript; the browser just sends it. sameSite lax covers most cross-site request forgery. The catch is the front end and API must share a site, so I deployed both on one Vercel domain.

Q: How do password resets work in SWE Handbook?
A: The server emails a link with a random token, and the database stores only a SHA-256 hash of it, so a leaked database can't be used to reset anyone's password. The link expires after 30 minutes and is deleted once used. The reset and login routes also have stricter rate limits.

Q: How do you enforce permissions in SWE Handbook?
A: On the server, for every route. Protected routes run protect, and admin routes add restrictTo("admin"), so a student gets a 403 even calling the API directly. Drafts are filtered in the SQL, and the client never sends a user id because the server takes it from the verified cookie. Front-end route guards only control what's shown.

Q: How did you protect SWE Handbook against SQL injection and XSS?
A: For SQL injection, every query uses placeholders like $1, so input is always treated as data. Sorting can't use a placeholder, so requests choose from a fixed list of ORDER BY clauses. For XSS, React escapes rendered text and I never use dangerouslySetInnerHTML, and the login token is in an httpOnly cookie.

Q: How does SWE Handbook handle errors on the server and the client?
A: On the server, expected problems throw an AppError with a status code and message, and one error handler turns them into responses; anything unexpected becomes a generic 500. On the client, apiClient turns a failed response into an ApiError so forms show the message under the right input. A throwing loader shows the route's error page, and an unreachable server shows a "server unreachable" page with Try again.

Q: How does SWE Handbook handle loading states?
A: Most data loads through React Router loaders before a page renders, so pages don't need their own loading flags. Admin lists dim the table and show a spinner while keeping old results visible. Forms disable the submit button while the request is in flight, and a failed test save offers a retry.

Q: How do search, sorting and pagination work in SWE Handbook?
A: Search and sort are stored in the URL, like ?q=react&sort=cards, so Back returns to the same list and links can be shared. Admin lists are handled on the server, with SQL returning one page of 10 plus the total count. Student lists are small, so they load once and filter and sort in the browser.

Q: What happens to a student's history when an admin deletes a set in SWE Handbook?
A: Their history stays. The set's id on old tests and study sessions is set to NULL with ON DELETE SET NULL, and each test row keeps a copy of the subject and set names, so history can still say which set it was. I kept it because a student's past results are their data, not the admin's.

Q: How is SWE Handbook deployed?
A: Both apps are in one Vercel project, defined as two services in vercel.json. Requests to /api go to the Express server as a serverless function, and every other path goes to the React build. Because both share one domain, the login cookie works without cross-site settings. The database is PostgreSQL on Neon, with secrets as Vercel environment variables.

Q: How did you get over 1,300 flashcards into SWE Handbook's database?
A: The cards live as markdown files, one folder per subject and one numbered file per set. A Node script parses them and checks every field against the same length limits as the database. It lists every problem at once and imports nothing if any are found. Everything goes in one transaction, and without a --write flag it's a dry run that rolls back.
