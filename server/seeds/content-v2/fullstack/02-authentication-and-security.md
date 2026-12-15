# Set: Authentication and Security Across the Stack
Description: Authentication and security end to end: auth flow, password hashing, JWT vs sessions, token storage, authorization, securing an API, and defending against XSS, SQL injection and CSRF.

Q: What's the difference between authentication and authorization, and how do you secure an API with both?
A: Authentication answers who you are, and authorization answers what you're allowed to do. Secure an API with middleware that verifies the token or session on every protected route, plus checks on roles and ownership. Return 401 if not logged in and 403 if not allowed.

Q: How would you handle user authentication in a full-stack app, from signup to a protected page?
A: On signup, hash the password with bcrypt and store only the hash. On login, check it with bcrypt.compare and issue a session or a JWT in an HttpOnly cookie. Middleware verifies it on each protected route, and React calls a /me endpoint on load to learn who is logged in.

Q: How are passwords hashed and stored?
A: Hashing is one-way, so the original password can't be recovered. Use a slow algorithm like bcrypt, which adds a random salt so identical passwords get different hashes. At login, bcrypt.compare hashes the attempt and compares it to the stored hash.

Q: How does JWT authentication work?
A: After login, the server signs a JSON Web Token with the user id and an expiry and returns it. The client sends it with each request, and the server verifies the signature without a database lookup. A JWT is signed, not encrypted, so never put secrets in it.

Q: What's the difference between session-based and JWT authentication, and how do you choose?
A: With sessions, the server stores the data and the browser holds only a session id in a cookie. With JWTs, the token carries the data and the server stores nothing. Sessions are easy to revoke, JWTs scale easily but are hard to revoke. For a single web app, sessions are a solid default.

Q: Where should a browser app store an authentication token: cookies or localStorage?
A: Prefer an HttpOnly, Secure, SameSite cookie. JavaScript can't read an HttpOnly cookie, so an XSS attack can't steal the token, while any script can read localStorage. The trade-off is that browsers send cookies automatically, so you need SameSite to limit CSRF.

Q: Why isn't hiding a button or a route in React enough for authorization?
A: Frontend code runs on the user's machine, so they can change it, and anyone can call your API directly with curl. Hidden buttons only improve the experience. The real check must happen on every API endpoint: verify the user's role and whether they own the record.

Q: How do you protect a full-stack app against cross-site scripting (XSS)?
A: XSS happens when an attacker's script runs in your page, usually through unescaped user content. React escapes JSX values by default, so the risks are dangerouslySetInnerHTML and unsafe links. If you must render user HTML, sanitize it with DOMPurify.

Q: How do you prevent SQL injection?
A: SQL injection happens when user input is concatenated into a query, so input like ' OR '1'='1 changes what it does. Use parameterized queries, where values are sent separately from the SQL: pool.query('SELECT * FROM users WHERE email = $1', [email]). Also validate input.

Q: What is CSRF, and how do you defend against it?
A: Cross-site request forgery tricks a logged-in user's browser into sending a state-changing request to your site from another site. It works because browsers attach cookies automatically. Defend with SameSite=Lax or Strict on the session cookie, and a CSRF token the attacker can't read. Never change state on GET requests.
