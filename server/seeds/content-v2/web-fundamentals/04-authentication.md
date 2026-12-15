# Set: Authentication and Authorization
Description: Password hashing, sessions vs JWTs, JWT structure and expiry, refresh tokens, revocation, token storage trade-offs, password reset tokens and 401 vs 403.

Q: What's the difference between authentication and authorization?
A: Authentication proves who you are, for example by logging in with a password. Authorization decides what you're allowed to do once the server knows who you are, for example whether you can delete another user's post. Authentication comes first.

Q: Why should you never store passwords in plain text?
A: If the database leaks, every user's password is exposed immediately. Because many people reuse passwords, the damage spreads to their accounts on other sites. Instead, store a salted hash made with a slow algorithm, so the original can't be recovered and stolen hashes are expensive to crack.

Q: What's the difference between hashing and encryption?
A: Encryption is two-way: with the key you can turn the ciphertext back into the original. Hashing is one-way: the output can't be reversed, and the same input always gives the same output. Use hashing for passwords, because the server only needs to check whether a new input matches. Use encryption when you need to read the data back later.

Q: What is salting, and why is it needed?
A: A salt is a random value added to each password before hashing, and it's stored next to the hash. It makes two users with the same password produce different hashes, which defeats precomputed rainbow tables and stops an attacker from cracking many accounts at once. The salt isn't secret, and bcrypt generates and stores it for you.

Q: Why use bcrypt instead of a fast hash like SHA-256 for passwords?
A: Fast hashes are designed for speed, so an attacker with a GPU can try billions of guesses per second. bcrypt is deliberately slow and has a cost factor that sets how much work each hash takes, so you can raise it as hardware gets faster. Argon2 is a modern alternative.

Q: What is the bcrypt cost factor, and what value would you use?
A: The cost factor, also called salt rounds, sets how much work bcrypt does, and each +1 doubles the time. A cost of 12 is a common default. It takes a fraction of a second per hash, which is unnoticeable for a login and painful for someone guessing at scale. Pick the highest value your login speed can tolerate.

Q: How do you verify a password at login if it's hashed?
A: You can't decrypt the stored hash, so you hash the submitted password again and compare. With bcrypt you call its compare function with the plain password and the stored hash, and it handles the salt for you. Return the same generic error for a wrong email or a wrong password, so attackers can't tell which accounts exist.

Q: What's the difference between session-based and token-based (JWT) authentication?
A: With sessions, the server stores the login data and gives the client a session ID, usually in a cookie. With JWTs, the server gives the client a signed token and stores nothing, so it scales easily. The catch is that a JWT is hard to revoke before it expires, while a session can be deleted at any time.

Q: Why is JWT authentication called stateless, and what's the catch?
A: The server doesn't keep a record of who's logged in. Everything it needs is in the signed token, so it only has to verify the signature and check the expiry. The catch is that the server can't easily invalidate a token that's already issued, so a stolen token works until it expires.

Q: What are the three parts of a JWT?
A: A JWT (JSON Web Token) has a header, a payload and a signature, joined by dots. The header names the signing algorithm. The payload holds claims, such as the user ID and an expiry time. The signature is computed from the header, the payload and a secret, and proves the token wasn't changed.

Q: Is a JWT encrypted? What should go in the payload?
A: No. A standard JWT is only signed, and anyone who has the token can decode and read the payload. The signature protects against tampering, not against reading. So put in only what you're happy for the client to see, usually the user ID, maybe a role, plus expiry. Never include passwords or secrets.

Q: How does JWT signing stop a client from tampering with a token?
A: The signature is created from the header and payload using a secret only the server knows. If a client edits the payload, say changing the user ID, the signature no longer matches, and verification fails. They can't make a new valid one without the secret. So the secret must be long, random and kept out of the code.

Q: How do JWT expiry times work, and how long should they be?
A: The exp claim holds a timestamp after which the token is invalid, and the server checks it on every request. Access tokens should be short-lived, such as 5 to 15 minutes, so a stolen one can only be abused briefly. Longer sessions are handled with refresh tokens.

Q: How does a client send a JWT, and what is the Bearer format?
A: The client puts it in the Authorization header: Authorization: Bearer <token>. Bearer means whoever holds the token gets access, so it must be sent over HTTPS only. The server verifies the signature and expiry, loads the user and returns 401 if anything fails.

Q: What happens when a logged-in user opens a protected route?
A: The client sends the token with the request. Middleware on the server verifies the signature and expiry, and checks that the user still exists. If it passes, the user is attached to the request and it goes on to the handler, which can then check things like role. If any check fails, the server returns 401 and the handler never runs.

Q: Where should the client store a JWT?
A: There's a trade-off. localStorage is easy, but any script on the page can read it, so one XSS hole leaks the token. An HttpOnly cookie can't be read by JavaScript, which protects against that, but the browser sends it automatically, so you need CSRF protection like SameSite. I prefer an HttpOnly, Secure, SameSite cookie.

Q: What is a refresh token, and why use one?
A: A refresh token is a long-lived credential used only to get new access tokens. The access token lives for minutes, so a leak does limited harm, while the user stays logged in for days without re-entering their password. The server keeps refresh tokens in a database, so it can revoke them.

Q: How can you revoke a JWT before it expires?
A: Because the server doesn't store JWTs, you have to add some state. A common option is a denylist of revoked token IDs that's checked on each request. Another is storing a token version or password-changed time per user and comparing it. Short access tokens plus revocable refresh tokens are the usual compromise.

Q: What's the difference between a 401 and a 403 response?
A: 401 Unauthorized really means unauthenticated: the request has no valid credentials, such as a missing or expired token, so the server doesn't know who you are. Logging in can fix it. 403 Forbidden means the server knows who you are but you aren't allowed to do this, such as a regular user calling an admin route.

Q: How should a password reset flow work?
A: The user asks for a reset with their email. The server creates a long random token, stores only its hash with a short expiry, and emails a link containing it. When the user sets a new password, the server checks the token, saves the new password hash and deletes the token.

Q: Why hash reset tokens in the database, and why is SHA-256 enough for them?
A: A reset token works like a temporary password, so if the database leaks with plain-text tokens, an attacker can take over accounts. Hashing means a leak gives only hashes. Unlike passwords, the tokens are long random values that can't be guessed, so a fast hash like SHA-256 is fine and bcrypt isn't needed.
