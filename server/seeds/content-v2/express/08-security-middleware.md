# Set: Security Middleware in Express
Description: Hardening an Express API with helmet, rate limiting, body size limits, input sanitizing and validation, hpp and CORS, and what changed with Express 5.

Q: What does helmet do, and where do you put it?
A: helmet is middleware that sets security-related HTTP response headers, such as Content-Security-Policy and X-Content-Type-Options. They reduce risks like clickjacking and some XSS. Add app.use(helmet()) at the top of the stack so every response gets the headers. It's a baseline, not a full defense.

Q: How do you add rate limiting to an Express API?
A: Use express-rate-limit: const limiter = rateLimit({ windowMs: 60 * 60 * 1000, limit: 100 }); app.use('/api', limiter). It counts requests per client IP, and once the limit is exceeded it responds with 429 Too Many Requests. Use a stricter limiter on login routes to slow brute-force attacks.

Q: What's a common mistake when rate limiting behind a proxy or load balancer?
A: Every request appears to come from the proxy's IP, so all users share one counter and get blocked together. Fix it with app.set('trust proxy', 1) so Express uses the real client address. Set the number of proxies correctly, because trusting too much lets clients fake their IP.

Q: How do you limit the size of the request body, and why?
A: Pass a limit option to the parser: app.use(express.json({ limit: '10kb' })). Larger bodies are rejected with 413. Without a limit, an attacker can send huge payloads that waste memory and CPU.

Q: What does data sanitization mean, and where does it go in the middleware order?
A: Sanitization cleans incoming data so it can't attack the app or database, for example by escaping HTML or stripping $ operators. It runs after the body parser and before the routes. It complements, but doesn't replace, validating input against a schema.

Q: How do you defend an Express and MongoDB app against NoSQL injection?
A: Never pass raw request input into a query. An attacker can send {"email": {"$gt": ""}, "password": "x"} so the query matches any user. Defenses: validate that fields are strings (a schema validator like Zod or Joi), and use Mongoose's sanitizeFilter option, which wraps operator objects in $eq.

Q: How do you defend against XSS in an Express API?
A: Escape output when rendering instead of mangling input, and sanitize HTML only where you accept it, with a maintained library like sanitize-html or DOMPurify. Also set a Content-Security-Policy through helmet and keep auth cookies httpOnly. The old xss-clean package is deprecated, so avoid it.

Q: What is HTTP parameter pollution, and what does hpp do?
A: Parameter pollution is when a request repeats a query parameter, like ?sort=price&sort=name. Express turns it into an array, which can break code that expects a string. The hpp middleware keeps only the last value, and hpp({ whitelist: ['price'] }) lets chosen names stay arrays.

Q: How do you enable CORS in an Express API?
A: Install the cors package and add it before your routes: app.use(cors({ origin: 'https://myapp.com', credentials: true })). It adds the headers that tell browsers which other origins may call the API. CORS is enforced by the browser, so it doesn't protect the API from tools like curl.

Q: Why validate input in Express, and how would you do it?
A: The client can send anything, including wrong types and extra fields, so validate req.body, req.query and req.params before using them. Use a schema library like Zod, Joi or express-validator in a middleware before the controller, and return 400 with the errors on failure.

Q: How do you hide that your server runs Express?
A: Express sends an X-Powered-By: Express header by default. helmet removes it, or you can call app.disable('x-powered-by'). It is a small step that makes fingerprinting slightly harder, since it doesn't fix any real vulnerability; the main defense is keeping dependencies patched.

Q: In what order would you register security middleware in an API?
A: helmet first, so every response gets its headers; then the rate limiter; then the body parser with a size limit; then sanitizing and validation; then hpp; then the routers. The 404 and error handlers come last.

Q: You need validation for a new endpoint, but the codebase already uses a validation library. How do you choose?
A: Follow what the codebase already uses. Consistency beats a "better" library: the team already knows it and the error format matches. For a brand-new project, a schema library like Zod is a good choice, since it also gives you TypeScript types.
