# Set: Web Security
Description: Common web attacks and their defenses: XSS, CSRF, injection (SQL and NoSQL), brute force, rate limiting, DoS, ReDoS, parameter pollution and security headers.

Q: What is cross-site scripting (XSS), and what are its types?
A: XSS is when an attacker gets their JavaScript to run in another user's browser on your site, so it can steal data and act as the user. In stored XSS, the script is saved on the server, like in a comment. In reflected XSS, it comes from a URL and is echoed back. DOM-based XSS comes from client-side code inserting untrusted input unsafely.

Q: How do you prevent XSS?
A: Treat all user input as data, and escape it when you output it. Modern frameworks like React escape by default, so avoid raw-HTML escape hatches such as innerHTML and dangerouslySetInnerHTML, and sanitize with a library like DOMPurify if you must render HTML. Also add a Content-Security-Policy header and set HttpOnly on session cookies.

Q: What is cross-site request forgery (CSRF)?
A: CSRF tricks a logged-in user's browser into sending an unwanted request to a site they're authenticated on. Because the browser attaches cookies automatically, a hidden form on a malicious page that POSTs to your bank looks like a real request. The attacker can trigger actions, like transferring money, but can't read the response.

Q: How do you defend against CSRF?
A: Set SameSite=Lax or Strict on cookies, which stops browsers from sending them on cross-site requests. For stronger protection, use CSRF tokens: a random value the server puts in the page and expects back in a form field or header, which an attacker's site can't read. Also never change state with GET requests.

Q: What is SQL injection, and how do you prevent it?
A: SQL injection happens when user input is concatenated into a SQL string, so the input runs as SQL. An input like ' OR '1'='1 can bypass a login. Prevent it with parameterized queries (prepared statements), where the database receives the query and the values separately and never treats a value as code. ORMs do this by default.

Q: What is NoSQL injection?
A: It's injection against databases like MongoDB, where the attacker sends query operators instead of plain values. If a login passes the request body straight into a query, sending {"password": {"$gt": ""}} can match any user without knowing the password. Defend by validating that input is the expected type, like a string and not an object.

Q: What is a brute force attack, and how do you defend against it?
A: Brute force means trying huge numbers of passwords against an account until one works. Defend with rate limiting, temporary lockouts, a slow password hash such as bcrypt, strong password rules and multi-factor authentication. Responses should stay the same whether the user or the password was wrong.

Q: What is rate limiting, and how does it work?
A: Rate limiting caps how many requests a client can make in a time window, for example 100 per hour per IP, and returns 429 Too Many Requests beyond that. Apply stricter limits to sensitive routes like login. It reduces brute force, scraping and some denial-of-service traffic.

Q: What is a denial-of-service (DoS) attack, and how do you reduce the risk?
A: A DoS attack tries to make a service unavailable by overwhelming it with requests or by sending requests that are very costly to handle. When it comes from many machines it's a DDoS. Mitigations include rate limiting, limits on request size, timeouts, pagination limits, caching and a CDN or a cloud provider's DDoS protection in front.

Q: What is a ReDoS attack, or an "evil regex"?
A: Regular expression denial of service happens when a badly written regex, like (a+)+$, takes extremely long on certain inputs. One crafted string can lock up a single-threaded server like Node. Avoid nested repeats in patterns, never use user-controlled patterns, and limit the input length.

Q: What is HTTP parameter pollution?
A: It's sending the same parameter more than once, like ?sort=price&sort=name, to confuse code that expects a single value. Many frameworks turn repeats into an array, so code that expects a string might crash or skip a validation check. Defend by validating types and taking only the value you expect.

Q: What's the difference between validating and sanitizing input?
A: Validation checks that input matches what you expect (type, length, format) and rejects it if not. Sanitizing cleans the input, like removing dangerous characters or HTML. Do both on the server, because client-side checks can be bypassed. Escaping on output and parameterized queries are still needed.

Q: What are security headers, and which ones matter most?
A: They're response headers that tell the browser to apply protections. Strict-Transport-Security forces HTTPS. Content-Security-Policy restricts where scripts can load from, which limits XSS damage. X-Frame-Options blocks clickjacking, where your site is hidden in a frame on a malicious page. Middleware can set sensible defaults.

Q: How do you avoid leaking information in error responses and login flows?
A: Don't send stack traces, SQL errors or file paths to clients, since they tell attackers how the system works. Log the details on the server and return a generic message. For login and password reset, respond the same whether or not the account exists, so attackers can't find out which emails are registered.
