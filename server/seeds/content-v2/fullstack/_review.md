# fullstack: before and after

38 answers changed, 0 left as they were (not listed).

## Full-Stack Architecture and Request Flow (01-architecture-and-request-flow.md)

**What is full-stack development, and what does each layer do?**

- Before: Full-stack development means building both the frontend and the backend of an application, and being able to take a feature from the UI through the API to the database. The client runs in the browser: HTML gives structure, CSS gives presentation and JavaScript (often with React) gives behavior. The server runs on a machine you control and handles business logic, authentication, the database and the API. The browser can't be trusted, so anything security-critical, like validation and permissions, must be enforced on the server.
- After: Full-stack development means building both the frontend and the backend, and taking a feature from the UI through the API to the database. The browser runs the UI, and the server handles business logic, the database and the API. Validation and permissions must be enforced on the server, because the browser can't be trusted.

**Walk me through what happens when a user clicks a button in a React app that loads data from an Express API.**

- Before: The click handler calls an API function in the client, which sends an HTTP request with fetch: method, URL, headers and an optional JSON body. The request reaches Express and passes through middleware such as CORS, JSON body parsing, logging and authentication. The route handler validates the input, queries the database, and returns a status code and JSON. The browser parses the response, the component saves the result in state, and React re-renders. Check res.ok in the client, because fetch doesn't reject on a 404 or 500.
- After: The click handler sends a fetch request to the Express API. Middleware runs, then the route handler queries the database and returns JSON. The component saves it in state and React re-renders. Gotcha: fetch doesn't reject on a 404 or 500, so check res.ok.

**What is MVC, and how do you structure a full-stack app so each layer has one job?**

- Before: MVC splits an app into Model (data and business rules), View (what the user sees) and Controller (receives input and connects the two). In a React and Express app, React is the view. On the server, a route maps a URL to a controller, the controller reads the request and calls a service, and the service talks to the database through a data layer. Keeping layers separate means you can change the database or the UI without rewriting everything, and you can test each part on its own.
- After: MVC splits an app into Model (data and rules), View (what the user sees) and Controller (takes input and connects the two). In React and Express, React is the view, and on the server a route calls a controller, which calls a service that talks to the database. That way you can change or test each layer on its own.

**How would you connect a Node API to a database and implement CRUD?**

- Before: Keep the connection string in an environment variable, create one shared connection or pool when the server starts, and expose each operation as a route. With PostgreSQL and the pg library, POST runs INSERT, GET runs SELECT, PATCH runs UPDATE and DELETE runs DELETE, always with placeholders, like pool.query('SELECT * FROM tasks WHERE id = $1', [id]), so input can't inject SQL. With MongoDB and Mongoose the same operations are Task.create, find, findByIdAndUpdate and findByIdAndDelete. Return 201 on create, 404 when nothing matches and 204 on delete.
- After: Keep the connection string in an environment variable, create one shared connection pool at startup and expose each operation as a route: POST inserts, GET selects, PATCH updates and DELETE deletes. Use placeholders like pool.query('SELECT * FROM tasks WHERE id = $1', [id]) so input can't inject SQL.

**How would you implement pagination end to end, from the UI to the database?**

- Before: The client sends page and limit query params, such as /items?page=2&limit=20. The server validates them, caps limit (say at 100), and fetches one slice: in SQL, ORDER BY id LIMIT 20 OFFSET 20 with a stable order. It also counts the total and returns the items plus page, limit and total, which the UI uses to draw page buttons. Offset gets slow on huge tables and can skip or repeat rows when data changes, so for feeds use keyset pagination: WHERE id < lastId ORDER BY id DESC LIMIT 20.
- After: The client sends page and limit params, like /items?page=2&limit=20. The server validates them and queries one slice with ORDER BY id LIMIT 20 OFFSET 20. It returns the items plus the total, so the UI can draw page buttons.

**Where should you validate input in a full-stack app, and how do you report errors?**

- Before: Validate in both places, for different reasons. Client-side validation gives fast feedback, but anyone can bypass it with curl or Postman, so the server must validate every request again and is the real authority. On the server, use a schema library such as Zod or Joi, return 400 (or 422) with a message per field, and send all errors through one central error-handling middleware that returns consistent JSON and never a stack trace. The client shows those field messages next to the inputs. If you use TypeScript, share the schema or types between both sides.
- After: Validate in both places. Client-side validation gives fast feedback, but anyone can bypass it, so the server must validate every request. The server returns a 400 with a message per field, and the client shows those next to the inputs.

**How do you keep the frontend and backend in sync as an API changes?**

- Before: Treat the API as a contract: agree on routes, request and response shapes, the error format and status codes before building. Write it down, for example as an OpenAPI spec, and share or generate TypeScript types from it so a breaking change fails at compile time instead of in production. Make changes backward compatible where you can, such as adding fields instead of renaming them, and version the API (/v2) when you must break it. Deploy the backend change before the frontend that needs it.
- After: Treat the API as a contract: agree on routes, request and response shapes and status codes up front, and write them down, for example as an OpenAPI spec. Share TypeScript types so a breaking change fails at compile time. Prefer adding fields over renaming them, and version the API (/v2) when you must break it.

**Why do you get CORS errors between a React dev server and an Express API, and how do you handle them?**

- Before: Browsers block a page from reading responses from another origin, and localhost:5173 and localhost:3000 differ by port. The server has to opt in with CORS headers. In Express, use the cors package with an explicit list of allowed origins, and turn on credentials only if you use cookies. In development a simpler option is the dev server's proxy, such as Vite's server.proxy, so the browser only talks to its own origin. Never use a wildcard origin with credentials. CORS is enforced by browsers only, so it doesn't replace authentication.
- After: Browsers block a page from reading responses from another origin, and localhost:5173 and localhost:3000 differ by port. The server has to opt in with CORS headers, in Express with the cors package and a list of allowed origins. In development, a proxy like Vite's server.proxy also avoids it.

**What's the difference between client state and server state in a React app?**

- Before: Client state belongs to the UI and lives only in the browser: whether a modal is open, what's typed in a form, which tab is selected. Server state is a copy of data owned by the backend, like a list of orders. It can go stale, can be changed by other users, and needs loading and error handling, caching and refetching. Use useState, useReducer or Context for client state. For server state, use a library like TanStack Query instead of copying the data into global state, so you get caching and invalidation after a mutation.
- After: Client state belongs to the UI, like whether a modal is open or what's typed in a form. Server state is a copy of data owned by the backend, which can go stale and needs loading, caching and refetching. Use useState for client state and a library like TanStack Query for server state.

**What is a WebSocket, and when would you use it instead of regular HTTP?**

- Before: HTTP is request and response: the client always starts the exchange and each request is independent. A WebSocket starts as an HTTP request that upgrades the connection, then stays open so both sides can send messages at any time with little overhead. Use it for chat, live notifications, collaborative editing and live dashboards. Use plain HTTP for normal CRUD. For one-way server updates, Server-Sent Events are simpler. The cost is stateful connections: scaling across servers needs a shared pub/sub like Redis, and you need reconnect logic and authentication at the handshake.
- After: HTTP is request and response, so the client always starts. A WebSocket keeps one connection open so both sides can send messages at any time. Use it for chat or live notifications, and plain HTTP for normal CRUD.

**What are the most common challenges in building full-stack applications?**

- Before: Most problems sit at the boundary between layers. Common ones are keeping the frontend and backend in sync (API contracts, validation on both sides), authentication and security, CORS and environment config, deciding where state lives, performance on both the client and the database, and differences between local, staging and production. A good habit is to define the API contract early, validate on the server, use the same environment variable names everywhere, and reproduce production-like conditions before shipping.
- After: Most problems sit at the boundary between layers. Common ones are keeping the frontend and backend in sync, authentication, CORS and environment config, and differences between local and production. Defining the API contract early and validating on the server helps.

**How do you debug an issue that appears somewhere between the frontend and the backend?**

- Before: First isolate which side is wrong. Reproduce the bug and open the browser Network tab: check the request URL, method, payload, status and response. Then send the same request directly with Postman or curl. If it fails there, the bug is in the backend. If it works, the frontend is sending something different or handling the response wrong. On the backend, read the logs, add logging with a request id and use a debugger. On the frontend, use the console, breakpoints and React DevTools. Fix it, then verify end to end.
- After: First isolate which side is wrong. Check the request and response in the browser Network tab, then send the same request with Postman or curl. If it fails there, the bug is in the backend, so read the logs. If it works, the frontend is sending or handling something wrong.

## Authentication and Security Across the Stack (02-authentication-and-security.md)

**What's the difference between authentication and authorization, and how do you secure an API with both?**

- Before: Authentication answers who you are, and authorization answers what you're allowed to do. Secure an API by serving it over HTTPS, using middleware that verifies the token or session on every protected route, checking roles and ownership (can this user edit this record?), validating input, rate limiting, restricting CORS to known origins, setting security headers with helmet, and keeping secrets in environment variables. Return 401 when the user isn't authenticated and 403 when they are but aren't allowed.
- After: Authentication answers who you are, and authorization answers what you're allowed to do. Secure an API with middleware that verifies the token or session on every protected route, plus checks on roles and ownership. Return 401 if not logged in and 403 if not allowed.

**How would you handle user authentication in a full-stack app, from signup to a protected page?**

- Before: On signup, validate the input, hash the password with bcrypt and store only the hash, returning 409 if the email exists. On login, find the user by email, compare the password with bcrypt.compare, and give the same vague error for a wrong email or password. Then issue a session or a JWT in an HttpOnly cookie. A middleware verifies it on each protected route and attaches req.user, or returns 401. In React, call a /me endpoint on load to learn who is logged in, guard routes with that, and make logout clear the cookie. Rate-limit login and use HTTPS.
- After: On signup, hash the password with bcrypt and store only the hash. On login, check it with bcrypt.compare and issue a session or a JWT in an HttpOnly cookie. Middleware verifies it on each protected route, and React calls a /me endpoint on load to learn who is logged in.

**How are passwords hashed and stored?**

- Before: Hashing is a one-way transformation, so the original password can't be recovered, unlike encryption. Use a slow, purpose-built algorithm such as bcrypt or Argon2, not a fast hash like SHA-256, because slowness makes brute-forcing stolen hashes expensive. Each password gets a random salt, so identical passwords produce different hashes and precomputed rainbow tables are useless. A cost factor sets how slow it is, and you raise it as hardware improves. bcrypt stores the salt and cost inside the hash string. At login, bcrypt.compare re-hashes the attempt and compares it.
- After: Hashing is one-way, so the original password can't be recovered. Use a slow algorithm like bcrypt, which adds a random salt so identical passwords get different hashes. At login, bcrypt.compare hashes the attempt and compares it to the stored hash.

**How does JWT authentication work?**

- Before: After login, the server signs a JSON Web Token containing claims such as the user id, role and an expiry time, and returns it. The client sends it with each request, usually as Authorization: Bearer <token> or in a cookie. The server verifies the signature and expiry, then trusts the claims without a database lookup. A JWT is signed, not encrypted: anyone can decode the payload, so never put secrets in it. Use a short expiry, such as 15 minutes, with a refresh token, because a signed JWT can't easily be revoked before it expires.
- After: After login, the server signs a JSON Web Token with the user id and an expiry and returns it. The client sends it with each request, and the server verifies the signature without a database lookup. A JWT is signed, not encrypted, so never put secrets in it.

**What's the difference between session-based and JWT authentication, and how do you choose?**

- Before: With sessions, the server stores the session data (in memory, Redis or the database) and gives the browser only a random session id in a cookie. With JWTs, the token itself carries the data and the server stores nothing. Sessions are easy to revoke and keep sensitive data on the server, but need a shared store when you run several servers. JWTs scale across servers and services without a lookup, but are hard to revoke. For a single web app with a browser client, sessions, or a JWT in an HttpOnly cookie, are a solid default. JWTs fit mobile clients and service-to-service calls.
- After: With sessions, the server stores the data and the browser holds only a session id in a cookie. With JWTs, the token carries the data and the server stores nothing. Sessions are easy to revoke, JWTs scale easily but are hard to revoke. For a single web app, sessions are a solid default.

**Where should a browser app store an authentication token: cookies or localStorage?**

- Before: Prefer an HttpOnly, Secure, SameSite cookie. JavaScript can't read an HttpOnly cookie, so an XSS attack can't steal the token. localStorage is easy to use, but any script that runs on the page can read it. The trade-off is that browsers send cookies automatically, so you need SameSite and often a CSRF token to stop cross-site requests. Note that HttpOnly doesn't stop XSS from making requests as the user, only from stealing the token, so you still have to prevent XSS. Cross-origin cookies also need credentials enabled on both fetch and CORS.
- After: Prefer an HttpOnly, Secure, SameSite cookie. JavaScript can't read an HttpOnly cookie, so an XSS attack can't steal the token, while any script can read localStorage. The trade-off is that browsers send cookies automatically, so you need SameSite to limit CSRF.

**Why isn't hiding a button or a route in React enough for authorization?**

- Before: Frontend code runs on the user's machine, so they can change it, and anyone can call your API directly with curl. Route guards and hidden buttons only improve the experience. The real check has to happen on every API endpoint: verify who the user is, then check their role and whether they own the record they're touching. Take the role from the server-side token or session, never from the request body. Also remember that anything in the bundle is public, so never ship secrets in frontend code or in VITE_ variables.
- After: Frontend code runs on the user's machine, so they can change it, and anyone can call your API directly with curl. Hidden buttons only improve the experience. The real check must happen on every API endpoint: verify the user's role and whether they own the record.

**How do you protect a full-stack app against cross-site scripting (XSS)?**

- Before: XSS happens when an attacker's script runs in your page, usually through unescaped user content. React escapes values in JSX by default, so the risks are dangerouslySetInnerHTML, innerHTML, unsafe URLs such as javascript: links, and third-party scripts. If you must render user HTML, sanitize it with a library like DOMPurify. On the server, validate input and escape output. Add a Content-Security-Policy header, keep tokens in HttpOnly cookies, and keep dependencies updated.
- After: XSS happens when an attacker's script runs in your page, usually through unescaped user content. React escapes JSX values by default, so the risks are dangerouslySetInnerHTML and unsafe links. If you must render user HTML, sanitize it with DOMPurify.

**How do you prevent SQL injection?**

- Before: SQL injection happens when user input is concatenated into a query, like "SELECT * FROM users WHERE email = '" + email + "'", so input such as ' OR '1'='1 changes the query. Use parameterized queries or prepared statements, where the values are sent separately from the SQL text: pool.query('SELECT * FROM users WHERE email = $1', [email]). ORMs do this for you, unless you drop into raw string queries. Also validate input, give the database user only the permissions it needs, and never return raw database errors to the client.
- After: SQL injection happens when user input is concatenated into a query, so input like ' OR '1'='1 changes what it does. Use parameterized queries, where values are sent separately from the SQL: pool.query('SELECT * FROM users WHERE email = $1', [email]). Also validate input.

**What is CSRF, and how do you defend against it?**

- Before: Cross-site request forgery tricks a logged-in user's browser into sending a state-changing request to your site from another site. It works because browsers attach cookies automatically. Defend with SameSite=Lax or Strict on the session cookie, a CSRF token that the attacker can't read, and checking the Origin header. Never change state on GET requests. APIs that send a token in an Authorization header rather than a cookie aren't affected by CSRF, but a token kept in localStorage is exposed to XSS instead.
- After: Cross-site request forgery tricks a logged-in user's browser into sending a state-changing request to your site from another site. It works because browsers attach cookies automatically. Defend with SameSite=Lax or Strict on the session cookie, and a CSRF token the attacker can't read. Never change state on GET requests.

## Rendering, Performance and Production (03-rendering-performance-and-deployment.md)

**What's the difference between client-side rendering, server-side rendering and static site generation?**

- Before: With CSR, the server sends a nearly empty HTML page and a JavaScript bundle, and the browser builds the page. Navigation afterwards is fast, but the first paint is slower and SEO is weaker by default. With SSR, the server renders HTML for each request, so users and crawlers see content right away, at the cost of server work on every request. With SSG, pages are rendered once at build time and served as static files from a CDN, which is fastest but only fits content that changes rarely. Pick per page: a dashboard can be CSR, a product page SSR and a blog SSG.
- After: With CSR, the browser builds the page from JavaScript, so navigation is fast but the first load and SEO are weaker. With SSR, the server renders HTML on each request, so content shows up right away. With SSG, pages are built once ahead of time and served as static files, which is fastest but only fits content that rarely changes.

**How would you implement server-side rendering in a modern React app?**

- Before: Use a framework such as Next.js, which handles routing, data fetching and rendering for you, instead of wiring up the server yourself. The server runs your React components to produce HTML and sends it, so the user sees content before the JavaScript loads. The browser then downloads the bundle and hydrates the page, attaching event handlers to the existing HTML so it becomes interactive. Hydration breaks, with a mismatch warning, if server and client render different output, for example from Date.now(), Math.random() or reading window during render.
- After: Use a framework like Next.js, which handles the server rendering for you. The server renders your components to HTML, so the user sees content before the JavaScript loads. The browser then hydrates the page, attaching event handlers so it becomes interactive.

**What can you do to improve the SEO of a React application?**

- Before: A plain client-rendered React app sends an almost empty HTML shell. Google can run JavaScript, but it's slower and less reliable, and many other crawlers and link-preview bots don't run it at all. The biggest fix is SSR or SSG, for example with Next.js. Also give every page a unique title and meta description, add Open Graph tags for link previews, use semantic HTML with one h1, use clean URLs and real <a href> links, publish a sitemap.xml and robots.txt, and keep Core Web Vitals healthy, since speed affects ranking.
- After: A plain React app sends an almost empty HTML page, which crawlers may not read well. The biggest fix is SSR or SSG, for example with Next.js. Also give each page a unique title and meta description, and use semantic HTML.

**How would you find and fix slow load times on a website?**

- Before: Measure first with Lighthouse and the Network tab. Common causes are large unoptimized images, big JavaScript bundles, too many or slow API calls, no caching or CDN, no compression, and slow server or database queries. Fixes: compress images and lazy-load them, code split so each page loads only what it needs, defer non-critical scripts, serve static assets through a CDN with long cache headers, enable gzip or Brotli, add database indexes, fix N+1 queries and paginate large responses. Re-measure after each change to confirm it helped.
- After: Measure first with Lighthouse and the Network tab. Common causes are large images, big JavaScript bundles and slow API or database calls. Fix them by compressing and lazy-loading images, code splitting, caching with a CDN and adding database indexes. Then re-measure.

**A client asks you to speed up their existing site. How do you approach it?**

- Before: Start with an audit instead of guessing: run Lighthouse, check the Network tab and look at real-user data such as Core Web Vitals field data. Agree on goals with the client, for example LCP under 2.5 seconds on mobile. Then fix the biggest wins first, usually images, bundle size, caching, and server and database response time. Make one change at a time, re-measure after each, and report before-and-after numbers so the client sees the result. Add monitoring afterward so the gains don't regress.
- After: Start with an audit instead of guessing: run Lighthouse and check the Network tab. Agree on a goal with the client, then fix the biggest wins first, usually images, bundle size, caching and slow server or database responses. Change one thing at a time, re-measure each time, and report before-and-after numbers so the client sees the result.

**How do you approach performance monitoring in a full-stack application?**

- Before: Watch both sides. On the frontend, track Core Web Vitals (LCP for loading, INP for responsiveness, CLS for layout stability) with Lighthouse in testing and real-user monitoring in production, and use an error tracker such as Sentry. On the backend, track response time percentiles (p95 and p99, not just the average), error rate, throughput, CPU and memory, and slow database queries. Use structured logs with request ids, and tracing if there are several services. Set alerts on thresholds and expose a health check endpoint. Tools include Sentry, Datadog, Grafana with Prometheus and New Relic.
- After: Watch both sides. On the frontend, track Core Web Vitals and errors with a tool like Sentry. On the backend, track response times, error rate and slow database queries. Set alerts so you hear about problems before users do.

**How do you manage environment variables and secrets across a full-stack app?**

- Before: Keep configuration and secrets outside the code so each environment can differ and secrets never enter the repo. On the backend, read process.env, load a git-ignored .env file locally with dotenv, commit a .env.example listing the names, set real values in the host's dashboard for production, and validate them at startup. The frontend gotcha: anything bundled into the browser is public. In Vite only variables prefixed with VITE_ are exposed, and they're baked in at build time. So the frontend gets only non-secret values like the API URL. If a secret leaks, rotate it.
- After: Keep configuration and secrets out of the code. Locally, use a git-ignored .env file, and in production set the values in the host's dashboard. Gotcha: anything bundled into the frontend is public, so it should only get non-secret values like the API URL.

**What does running a full-stack app on HTTPS in production involve?**

- Before: HTTPS is HTTP over TLS: it encrypts traffic, stops it being changed in transit, and proves the server's identity through a certificate. In practice, most hosts issue and renew certificates for you (often via Let's Encrypt), and you redirect all HTTP traffic to HTTPS and send an HSTS header so browsers refuse plain HTTP. Mark session cookies Secure. If Express sits behind a proxy or load balancer that ends TLS, set trust proxy so req.secure and secure cookies work. Avoid mixed content, since browsers block HTTP resources on HTTPS pages.
- After: HTTPS is HTTP over TLS: it encrypts traffic, stops it being changed in transit and proves the server's identity with a certificate. Most hosts issue and renew certificates for you. Redirect all HTTP traffic to HTTPS and mark session cookies Secure. If Express sits behind a proxy that ends TLS, set trust proxy so secure cookies work.

## Behavioral and Career Questions (04-behavioral-and-career-questions.md)

**What interests you about full-stack development?**

- Before: I moved into development after working in a role where I facilitated communication between stakeholders and developers on requirements and bug reports. I saw how much gets lost between a request and the finished feature, and I wanted to build it myself, not just describe it. Full stack appeals to me because I can take a feature from the UI through the API to the data and see it work end to end. My background also means I write clear tickets and bug reports, and I know what developers need to hear. I've built projects to practice that whole path.
- After: I moved into development after working in a role where I facilitated communication between stakeholders and developers on requirements and bug reports. I saw how much gets lost between a request and the finished feature, and I wanted to build it myself. Full stack appeals to me because I can take a feature from the UI through the API to the data. I've built projects to practice that whole path.

**Which programming languages are you strongest in?**

- Before: JavaScript is my strongest language. I use it on the frontend with React and on the backend with Node and Express, so I can work across the whole stack in one language and move between layers without a context switch. I'm also getting more comfortable with SQL and TypeScript, because real projects need a typed codebase and a relational database. I'm honest about the gaps: if a team uses something else, I learn the fundamentals first and then build something small with it to make them stick.
- After: JavaScript is my strongest language. I use it on the frontend with React and on the backend with Node and Express, so I can work across the whole stack in one language. I'm also getting more comfortable with SQL and TypeScript. If a team uses something else, I learn the fundamentals first and then build something small with it.

**What skills are most important for a full-stack developer?**

- Before: First, strong fundamentals in one language, in my case JavaScript, since frameworks change but the language doesn't. Second, understanding how the frontend and backend communicate: HTTP, JSON, status codes, authentication. Third, database basics, such as modeling data and writing queries. Fourth, debugging across layers. Fifth, Git and working through pull requests. Finally, communication, because a lot of the job is clarifying requirements and explaining trade-offs. The ability to learn quickly matters as much as any single tool.
- After: First, strong fundamentals in one language, in my case JavaScript, since frameworks change but the language doesn't. Second, understanding how the frontend and backend communicate: HTTP, JSON, status codes and authentication. Third, debugging across layers and communicating clearly. The ability to learn quickly matters as much as any single tool.

**What's the most important character trait for a full-stack developer?**

- Before: Adaptability. The stack changes constantly, and on any given day you might spend your time on the frontend, then on the backend, then on the connection between them. You have to switch contexts, pick up unfamiliar tools and manage the contract between the layers. For example, a bug might look like a React problem and turn out to be a wrong status code from the API. Being willing to follow it to wherever the cause is, and learn what's needed there, is what makes the difference.
- After: Adaptability. On any given day you might work on the frontend, the backend or the connection between them, so you have to pick up unfamiliar tools quickly. A bug might look like a React problem and turn out to be a wrong status code from the API. You have to follow it wherever the cause is.

**How do you stay current with new technology?**

- Before: I follow newsletters from instructors whose courses I've taken, such as Jonas Schmedtmann, and watch YouTube channels about web development. I read the official docs and release notes of the tools I use, because they're the most reliable source. Most important, I build small projects to try new tools, since I only really understand something after using it. Before adopting anything at work, I'd test it in a small prototype and weigh the maintenance cost against the benefit instead of chasing every trend.
- After: I follow newsletters from instructors whose courses I've taken, such as Jonas Schmedtmann, and watch YouTube channels about web development. I read the official docs of the tools I use. Most important, I build small projects to try new tools, since I only really understand something after using it.

**How comfortable are you with design patterns?**

- Before: I'm comfortable with the ones I use regularly and still learning the formal ones. I work with MVC to separate data, UI and request handling, the Provider pattern through React Context, Factory-style functions that create configured objects, and middleware in Express, which is a chain of handlers. I also use the Observer idea through event listeners and EventEmitter. I treat patterns as vocabulary for solving a known problem, not as a goal, and I'd rather keep code simple than force a pattern where it isn't needed.
- After: I'm comfortable with the ones I use regularly and still learning the formal ones. I work with MVC to separate data, UI and request handling, the Provider pattern through React Context, and middleware in Express. I treat patterns as tools for a known problem and keep code simple rather than force one.

**What is pair programming, and why is it beneficial?**

- Before: Pair programming is two developers working on one task together: the driver types, and the navigator reviews, thinks ahead and spots mistakes, and they swap roles often. The benefits are fewer bugs, shared knowledge, faster onboarding and better design decisions, since two people question each other's choices. The cost is two people on one task, so it's best for hard problems, tricky bugs and onboarding rather than routine work. I like it as a way to learn from more experienced developers.
- After: Pair programming is two developers working on one task: the driver types and the navigator reviews and thinks ahead, and they swap often. The benefits are fewer bugs and shared knowledge. I like it as a way to learn from more experienced developers.

**Tell me about a project you're proud of.**

- Before: I'd pick one project and walk through it in order: the problem it solves, my role, the stack and why I chose it, the hardest challenge and how I solved it, the result, and what I'd improve. For example: "I built a full-stack app with a React frontend, an Express API and a database. The hardest part was authentication, because I had to decide where to store the token and protect routes on both sides. I used an HttpOnly cookie and server-side checks, and I'd add refresh tokens next." Specific decisions show more than a list of features.
- After: Pick one project and walk through it: the problem, your role, the stack, the hardest challenge and what you'd improve. For example: "I built a full-stack app with React, Express and a database. The hardest part was authentication, because I had to decide where to store the token. I used an HttpOnly cookie and server-side checks, and I'd add refresh tokens next."

