# Set: Express Basics, Routing and Responses
Description: What Express is, how routes match requests, how to read params, queries and bodies, how to send responses, and how to format an API's output.

Q: What is Express, and why use it instead of Node's built-in http module?
A: Express is a minimal web framework built on top of Node's http module. With the raw module, one function receives every request and you parse URLs, methods and bodies yourself. Express adds routing, a middleware pipeline and helpers like res.json() and req.params. It is unopinionated, so you choose your own database layer and folder structure.

Q: How do you create and start a minimal Express server?
A: Install it with npm i express, create an app, define a route and listen on a port: const app = require('express')(); app.get('/', (req, res) => res.send('ok')); app.listen(3000). In real projects the app is exported from app.js and a separate server.js calls listen.

Q: What is routing, and what are the parts of a route definition?
A: Routing means matching a request's HTTP method and path to a handler function. A definition has the method, the path and a handler that receives (req, res, next): app.get('/users', (req, res) => res.json(users)). The handler must send a response or call next.

Q: What's the difference between req.params, req.query and req.body, and when do you use each?
A: req.params holds values from the path, like the id in /users/:id. req.query holds the part after the ?, like /search?term=cat, used for filtering, sorting and pagination. req.body holds the data sent in a POST, PUT or PATCH, and needs a body parser. Params and query values arrive as text, so convert an id or page number yourself.

Q: How do you define and read route parameters, including optional ones?
A: Put a colon before the name in the path and read it from req.params: app.get('/users/:id', (req, res) => res.json({ id: req.params.id })). You can use several, like /users/:userId/posts/:postId. Values are always strings, so validate or convert them before use.

Q: Why is req.body undefined or empty, and how do you fix it?
A: Express does not read the request body by default. Add body-parsing middleware before your routes: app.use(express.json()) for JSON and app.use(express.urlencoded({ extended: true })) for HTML form posts. express.json only parses requests with a Content-Type of application/json, so a client that omits that header gets no parsed body.

Q: How does Express parse query strings, and what happens when a key is repeated?
A: Express parses the query string into req.query. If a key repeats, like /items?sort=price&sort=rating, the value becomes an array instead of a string, so code that calls string methods on it will throw. Treat req.query values as untrusted input and check their type.

Q: What does app.route() do, and when would you use it?
A: app.route(path) lets you chain several HTTP methods on one path, so you write the path once: app.route('/items').get(getAllItems).post(createItem). It avoids typos and keeps one resource's handlers together. The behavior is the same as separate app.get and app.post calls.

Q: Does the order of route definitions matter?
A: Yes. Express checks routes in the order they are registered, and the first handler that sends a response wins. If /users/:id comes before /users/me, a request for /users/me matches the first one and treats 'me' as an id. Put specific routes first, and the 404 and error handlers last.

Q: What do req and res represent in a handler?
A: req is the incoming request: method, URL, headers, params, query, body, and anything middleware attached, like req.user. res is the outgoing response, with methods to set the status and send data: status, json, send, redirect, cookie.

Q: What's the difference between res.send, res.json and res.end?
A: res.json(obj) sends JSON and sets the Content-Type to application/json, so use it in APIs. res.send() picks the type from what you give it: a string goes out as HTML, an object as JSON. res.end() just ends the response with no body handling. None of them stops your function, so return after sending.

Q: How do you set the status code and headers on a response?
A: Chain res.status() before the sender: res.status(201).json(newItem). Set headers with res.set('X-Name', 'value'). Typical choices are 200 for reads and updates, 201 for a created resource, 204 with no body for a delete, 400 for bad input and 404 for a missing resource.

Q: How do you serve static files in Express?
A: Use the built-in middleware: app.use(express.static(path.join(__dirname, 'public'))). A request for /logo.png then returns public/logo.png without any route handler. Build the path from __dirname so it works wherever the process is started.

Q: Why version your API, and how do you do it in Express?
A: Versioning lets you ship breaking changes without breaking clients that use the old behavior. The simplest way is a URL prefix: mount the routers under /api/v1 with app.use('/api/v1/tours', tourRouter), and later add /api/v2 next to it while v1 keeps working.

Q: What is the JSend response format?
A: JSend is one convention for a consistent JSON response shape. status is 'success' when the request worked, 'fail' for a rejected client request (4xx), and 'error' for a server failure (5xx). Example: res.json({ status: 'success', data: { user } }). What matters is that every endpoint uses the same shape.

Q: What does it mean to envelope a response, and what is a results field for?
A: Enveloping means wrapping the payload in an object instead of returning it bare, like { status, results, data: { tours } } rather than a plain array. The wrapper leaves room for extra information, such as results (the number of items) or pagination info, without breaking clients later.

Q: What changed in Express 5 that you'd notice day to day?
A: Express 5 is now the default version on npm. The biggest change is that rejected promises from async handlers go to the error middleware automatically. Route path syntax also changed, so app.get('*') becomes '/{*splat}', and req.body is undefined when no body parser ran. Some old methods were removed.

Q: Several endpoints return unrelated JSON shapes for similar successes and errors. How do you make them consistent?
A: Pick one response shape and enforce it in one place. For example, success is { status: 'success', data } and errors are { status: 'error', message }. Send successes through a small helper, and let one global error handler format every error.
