# Set: Cookies, Same-Origin Policy and CORS
Description: How cookies work and what their flags do, the same-origin policy, and how CORS, preflight requests and credentials work.

Q: What is a cookie, and how does it get from the server to the browser and back?
A: A cookie is a small piece of data that a server asks the browser to store. The server sends a Set-Cookie response header, and the browser then sends the cookie back in a Cookie header on later requests to that site. Cookies are how stateless HTTP remembers things like a session ID, login or preference.

Q: What does the HttpOnly flag do?
A: HttpOnly makes the cookie invisible to JavaScript: document.cookie can't read it, though the browser still sends it with requests. That stops an XSS attack from stealing the value, so it should be set on session and auth cookies. It doesn't protect against CSRF.

Q: What does the Secure flag do?
A: Secure tells the browser to send the cookie only over HTTPS, never over plain HTTP. Without it, the cookie could be read by anyone on the network if the user visits an http:// URL. Auth cookies should always have it in production.

Q: What does the SameSite attribute do?
A: SameSite controls whether the browser sends a cookie on cross-site requests. Strict never sends it cross-site. Lax sends it only when the user clicks a link to your site, and it's the modern default. None sends it everywhere and requires Secure. Lax or Strict is the main defense against CSRF.

Q: What's the difference between the Expires and Max-Age cookie attributes?
A: Both say when the cookie is deleted. Expires is an absolute date, and Max-Age is the number of seconds from now. A cookie with neither is a session cookie and is deleted when the browser closes. The server can't delete a cookie itself, so it overwrites it with one that has already expired.

Q: How do Domain and Path scope a cookie?
A: Path limits the cookie to URLs under that path, with / meaning the whole site. If you set no Domain, the cookie goes only to the exact host that set it. Setting Domain=example.com also shares it with every subdomain, which widens the exposure, so leave it off unless you need that.

Q: How do you log a user out when you use cookies?
A: Clear the cookie by sending a Set-Cookie with the same name and an expiry in the past. If it's a server session, also delete the session record on the server. With a JWT in a cookie, clearing the cookie only removes it from that browser, and the token stays valid until it expires.

Q: What is the same-origin policy?
A: It's a browser security rule that stops a page from reading data from a different origin. An origin is the combination of scheme, host and port, so https://a.com, http://a.com and https://a.com:8080 are all different origins. Without it, any website you visit could use your logged-in session to read your email or bank account.

Q: What is CORS, and why do you need it?
A: CORS (Cross-Origin Resource Sharing) is how a server tells browsers which other origins may read its responses. You need it when a front end on one origin, like localhost:3000, calls an API on another. The server opts in with headers such as Access-Control-Allow-Origin. Only browsers enforce it, not tools like curl.

Q: What is a preflight request?
A: For risky requests, the browser first sends an OPTIONS request asking if the real one is allowed. The server answers with Access-Control-Allow-* headers, and only then does the browser send the real request. PUT, DELETE, a custom header like Authorization, or a JSON Content-Type can trigger it.

Q: How do you send cookies in a cross-origin request?
A: Both sides must opt in. The client sets credentials: 'include' on fetch. The server must respond with Access-Control-Allow-Credentials: true and an explicit Access-Control-Allow-Origin naming the origin, because the wildcard * isn't allowed with credentials. The cookie also needs SameSite=None with Secure for a cross-site request.

Q: You get a CORS error in the console. How do you debug it?
A: The browser blocks the response, so the request usually reached the server, and the fix is on the server. It must send the right Access-Control-Allow-Origin header and answer preflight OPTIONS requests. Check the Network tab for the OPTIONS request. Common mistakes are a wrong origin or using * with credentials.

Q: Does CORS protect your API from attackers?
A: No. CORS only controls what a browser lets JavaScript on other sites read. Anyone can call your API with curl or a script, and a simple cross-site request like a form POST is still sent even if the response is blocked. You still need authentication, authorization and CSRF protection.
