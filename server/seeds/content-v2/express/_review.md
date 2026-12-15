# express: before and after

107 answers changed, 19 left as they were (not listed).

## Express Basics, Routing and Responses (01-express-basics-and-routing.md)

**What is Express, and why use it instead of Node's built-in http module?**

- Before: Express is a minimal web framework built on top of Node's http module. With the raw module you get one function that receives every request, so you parse URLs, methods and bodies yourself. Express adds routing (matching a method and path to a handler), a middleware pipeline, and helpers like res.json() and req.params. It is unopinionated: there is no built-in database layer, templating choice or folder structure, so you pick those yourself.
- After: Express is a minimal web framework built on top of Node's http module. With the raw module, one function receives every request and you parse URLs, methods and bodies yourself. Express adds routing, a middleware pipeline and helpers like res.json() and req.params. It is unopinionated, so you choose your own database layer and folder structure.

**How do you create and start a minimal Express server?**

- Before: Install it with npm i express, then create an app, define a route and listen on a port: const express = require('express'); const app = express(); app.get('/', (req, res) => res.send('ok')); app.listen(3000, () => console.log('Listening')). app.listen starts the underlying Node HTTP server and runs the callback once it is ready. In real projects the app is built and exported from app.js, and a separate server.js calls listen.
- After: Install it with npm i express, create an app, define a route and listen on a port: const app = require('express')(); app.get('/', (req, res) => res.send('ok')); app.listen(3000). In real projects the app is exported from app.js and a separate server.js calls listen.

**What is routing, and what are the parts of a route definition?**

- Before: Routing means matching an incoming request's HTTP method and path to a handler function. A definition has the method (app.get, app.post, app.patch, app.delete), the path ('/users/:id') and one or more handlers that receive (req, res, next). Example: app.get('/users', (req, res) => res.json(users)). A handler must end the request by sending a response, or pass control on by calling next.
- After: Routing means matching a request's HTTP method and path to a handler function. A definition has the method, the path and a handler that receives (req, res, next): app.get('/users', (req, res) => res.json(users)). The handler must send a response or call next.

**What's the difference between req.params, req.query and req.body, and when do you use each?**

- Before: req.params holds values from the path itself, such as the id in /users/:id, and identifies one resource. req.query holds the query string after the ?, like /search?term=cat&page=2, and is for optional filtering, sorting and pagination. req.body holds the data sent in the request body of POST, PUT and PATCH requests, and only exists after a body parser has run. Params and query values are always strings, so convert them yourself, for example Number(req.query.page).
- After: req.params holds values from the path, like the id in /users/:id. req.query holds the part after the ?, like /search?term=cat, used for filtering, sorting and pagination. req.body holds the data sent in a POST, PUT or PATCH, and needs a body parser. Params and query values arrive as text, so convert an id or page number yourself.

**How do you define and read route parameters, including optional ones?**

- Before: Put a colon before the name in the path and read it from req.params: app.get('/users/:id', (req, res) => res.json({ id: req.params.id })). You can use several, like /users/:userId/posts/:postId. Values are strings, so validate or convert them before use. Express 5 changed optional parameters to braces, '/users{/:id}', where Express 4 used '/users/:id?'.
- After: Put a colon before the name in the path and read it from req.params: app.get('/users/:id', (req, res) => res.json({ id: req.params.id })). You can use several, like /users/:userId/posts/:postId. Values are always strings, so validate or convert them before use.

**Why is req.body undefined or empty, and how do you fix it?**

- Before: Express does not read the request body by default, because it arrives as a stream. Add body-parsing middleware before your routes: app.use(express.json()) for JSON and app.use(express.urlencoded({ extended: true })) for HTML form posts. express.json only parses requests whose Content-Type is application/json, so a client that omits the header gets no parsed body. In Express 5, req.body is undefined when nothing was parsed, where Express 4 gave an empty object.
- After: Express does not read the request body by default. Add body-parsing middleware before your routes: app.use(express.json()) for JSON and app.use(express.urlencoded({ extended: true })) for HTML form posts. express.json only parses requests with a Content-Type of application/json, so a client that omits that header gets no parsed body.

**How does Express parse query strings, and what happens when a key is repeated?**

- Before: Express parses the query string into req.query. If a key repeats, like /items?sort=price&sort=rating, the value becomes an array instead of a string, so code that calls string methods on it will throw. Express 4 used the extended parser by default, which turns a[b]=1 into a nested object. Express 5 defaults to the simple parser, which does not nest. Either way, treat req.query values as untrusted and validate their type.
- After: Express parses the query string into req.query. If a key repeats, like /items?sort=price&sort=rating, the value becomes an array instead of a string, so code that calls string methods on it will throw. Treat req.query values as untrusted input and check their type.

**What does app.route() do, and when would you use it?**

- Before: app.route(path) lets you chain several HTTP methods on one path, so you write the path once: app.route('/api/v1/items').get(getAllItems).post(createItem). It avoids typos from repeating a path and keeps handlers for one resource together. It's a style choice only; the behavior is the same as separate app.get and app.post calls. Routers have the same method.
- After: app.route(path) lets you chain several HTTP methods on one path, so you write the path once: app.route('/items').get(getAllItems).post(createItem). It avoids typos and keeps one resource's handlers together. The behavior is the same as separate app.get and app.post calls.

**Does the order of route definitions matter?**

- Before: Yes. Express checks routes and middleware in the order they are registered, and the first handler that sends a response ends the request. If /users/:id is registered before /users/me, the request for /users/me matches the first one and treats 'me' as an id. Put specific routes before parameterized ones, and put the catch-all 404 handler and the error handler last.
- After: Yes. Express checks routes in the order they are registered, and the first handler that sends a response wins. If /users/:id comes before /users/me, a request for /users/me matches the first one and treats 'me' as an id. Put specific routes first, and the 404 and error handlers last.

**What do req and res represent in a handler?**

- Before: req is the incoming request: method, URL, headers, params, query, body, cookies (once parsed) and anything earlier middleware attached, such as req.user. res is the outgoing response, with methods to set the status, headers and cookies and to send data: status, json, send, redirect, cookie, sendFile. They extend Node's request and response objects. Node lowercases header names in req.headers, so read req.headers.authorization, or use req.get('Authorization'), which is case-insensitive.
- After: req is the incoming request: method, URL, headers, params, query, body, and anything middleware attached, like req.user. res is the outgoing response, with methods to set the status and send data: status, json, send, redirect, cookie.

**What's the difference between res.send, res.json and res.end?**

- Before: res.json(obj) converts a value to JSON and sets Content-Type to application/json; use it in APIs. res.send() picks the Content-Type from what you give it: a string is sent as HTML, an object or array as JSON, a Buffer as binary. res.end() ends the response with no content handling and is mostly used for an empty body. None of them stops your function, so return after sending if more code follows.
- After: res.json(obj) sends JSON and sets the Content-Type to application/json, so use it in APIs. res.send() picks the type from what you give it: a string goes out as HTML, an object as JSON. res.end() just ends the response with no body handling. None of them stops your function, so return after sending.

**How do you set the status code and headers on a response?**

- Before: Chain res.status() before the sender: res.status(201).json(newItem). Set headers with res.set('X-Name', 'value'). Typical choices are 200 for reads and updates, 201 for a created resource, 204 with no body for a delete, 400 for bad input and 404 for a missing resource. res.sendStatus(204) sets the code and sends its standard text as the body. In Express 5 the status must be an integer from 100 to 999.
- After: Chain res.status() before the sender: res.status(201).json(newItem). Set headers with res.set('X-Name', 'value'). Typical choices are 200 for reads and updates, 201 for a created resource, 204 with no body for a delete, 400 for bad input and 404 for a missing resource.

**How do you serve static files in Express?**

- Before: Use the built-in middleware: app.use(express.static(path.join(__dirname, 'public'))). A request for /logo.png then returns public/logo.png without any route handler. Build an absolute path from __dirname, because a relative path resolves from wherever the process was started. In production, static files are often served by a CDN or reverse proxy like Nginx instead.
- After: Use the built-in middleware: app.use(express.static(path.join(__dirname, 'public'))). A request for /logo.png then returns public/logo.png without any route handler. Build the path from __dirname so it works wherever the process is started.

**Why version your API, and how do you do it in Express?**

- Before: Versioning lets you ship breaking changes without breaking clients that still rely on the old behavior. The simplest way is a URL prefix: mount the routers under /api/v1 with app.use('/api/v1/tours', tourRouter), and later add /api/v2 next to it while v1 keeps working. Alternatives are a version in a header or media type, which keep URLs clean but are harder to test from a browser.
- After: Versioning lets you ship breaking changes without breaking clients that use the old behavior. The simplest way is a URL prefix: mount the routers under /api/v1 with app.use('/api/v1/tours', tourRouter), and later add /api/v2 next to it while v1 keeps working.

**What is the JSend response format?**

- Before: JSend is one convention for a consistent JSON envelope, not a standard you must use. A status of success means the request worked and the payload sits in data; fail means the client's request was rejected (4xx), with details in data; error means the server failed (5xx), with a message. Example: res.status(200).json({ status: 'success', data: { user } }). Teams use other shapes too, like plain data plus an error object. What matters is that every endpoint uses the same one, so clients handle them all the same way.
- After: JSend is one convention for a consistent JSON response shape. status is 'success' when the request worked, 'fail' for a rejected client request (4xx), and 'error' for a server failure (5xx). Example: res.json({ status: 'success', data: { user } }). What matters is that every endpoint uses the same shape.

**What does it mean to envelope a response, and what is a results field for?**

- Before: Enveloping means wrapping the payload in an object instead of returning it bare, like { status, results, data: { tours } } rather than a plain array. The wrapper leaves room for metadata, such as results (the number of items in an array response) or pagination info, without breaking clients later. Some sources say enveloping prevents old JSON array hijacking attacks, but that is a legacy browser issue; today the benefit is flexibility.
- After: Enveloping means wrapping the payload in an object instead of returning it bare, like { status, results, data: { tours } } rather than a plain array. The wrapper leaves room for extra information, such as results (the number of items) or pagination info, without breaking clients later.

**What changed in Express 5 that you'd notice day to day?**

- Before: Express 5 is now the default version on npm. The changes you hit most: rejected promises from async handlers go to error middleware automatically; path syntax follows path-to-regexp v8, so app.get('*') becomes '/{*splat}' and optional params use braces; req.body is undefined when unparsed; and removed signatures like res.json(status, obj) and app.del are gone.
- After: Express 5 is now the default version on npm. The biggest change is that rejected promises from async handlers go to the error middleware automatically. Route path syntax also changed, so app.get('*') becomes '/{*splat}', and req.body is undefined when no body parser ran. Some old methods were removed.

**Several endpoints return unrelated JSON shapes for similar successes and errors. How do you make them consistent?**

- Before: Pick one response envelope and enforce it in one place. For example, success is { status: 'success', data } and errors are { status: 'error', message }. Send successes through a small helper function, and let a single global error handler format every error, so controllers never build error JSON by hand. JSend is one common choice, and RFC 9457 problem details is another for errors. The format matters less than using it everywhere and documenting it, so the frontend can handle every endpoint the same way.
- After: Pick one response shape and enforce it in one place. For example, success is { status: 'success', data } and errors are { status: 'error', message }. Send successes through a small helper, and let one global error handler format every error.

## Routers, Controllers and Project Structure (02-routers-controllers-and-project-structure.md)

**What is a controller, and why separate it from the route definitions?**

- Before: A controller is a function (usually in its own file) that handles a request: it reads input from req, calls the model or other logic, and sends the response. Routes then only map a method and path to a controller function. Separating them keeps route files readable, lets you reuse and test handlers on their own, and makes each file do one job. Example: exports.getUsers = async (req, res) => { ... }.
- After: A controller is a function, usually in its own file, that handles a request: it reads input from req, calls the model or other logic, and sends the response. Routes then only map a method and path to a controller. This keeps route files readable and lets you test handlers on their own.

**What is express.Router, and what problem does it solve?**

- Before: express.Router() creates a mini-app that can hold its own routes and middleware but is not a server by itself. You define routes on it, export it, and mount it on the main app. It solves the problem of one huge app.js with every route in it: you group routes by resource (users, posts, auth) in separate files. Example: const router = express.Router(); router.get('/', getUsers); module.exports = router.
- After: express.Router() creates a mini-app that holds its own routes and middleware. You define routes on it, export it and mount it on the main app. It solves the one huge app.js problem by letting you group routes by resource (users, posts, auth) in separate files.

**What does it mean to mount a router?**

- Before: Mounting attaches a router to a path prefix with app.use. For example, app.use('/api/v1/users', userRouter) sends every request starting with /api/v1/users to that router, and the router's own paths are relative to the prefix. So router.get('/:id') inside userRouter answers GET /api/v1/users/:id. Because a router is middleware, mounting it also runs any router.use middleware for those paths.
- After: Mounting attaches a router to a path prefix with app.use. For example, app.use('/api/v1/users', userRouter) sends every request starting with /api/v1/users to that router, and the router's own paths are relative to the prefix. So router.get('/:id') inside userRouter answers GET /api/v1/users/:id.

**How would you structure a router file for a resource?**

- Before: Create the router, define the collection routes first, then the single-item routes, import the handlers from the controller and export the router. Example: router.route('/').get(getAllUsers).post(createUser); router.route('/:id').get(getUser).patch(updateUser).delete(deleteUser); module.exports = router. Keeping the same order in every file makes routers easy to scan, and the router file should hold no business logic.
- After: Create the router, define the collection routes first, then the single-item routes, with the handlers imported from the controller, and export it: router.route('/').get(getAllUsers).post(createUser); router.route('/:id').get(getUser).patch(updateUser).delete(deleteUser). The router file holds no business logic.

**Why use one router per resource instead of a single router?**

- Before: One router per resource (users, posts, auth) keeps files small and focused, so each team member can work on a feature without touching the others. It also lets you attach middleware to a single resource, like router.use(protect) on everything under /users, without affecting the rest of the app. It maps cleanly to a versioned URL layout, where each router is mounted once under /api/v1.
- After: One router per resource (users, posts, auth) keeps files small and focused, so people can work on a feature without touching the others. It also lets you attach middleware to a single resource, like router.use(protect) on everything under /users, without affecting the rest of the app.

**What does MVC mean, and which parts does a backend API use?**

- Before: MVC is Model-View-Controller: models handle data and business rules, views render the UI, and controllers take requests and coordinate the two. A JSON API has no server-rendered views, because the frontend renders the UI, so you mostly use models and controllers, plus routes to connect URLs to controllers. The "view" is effectively the JSON response.
- After: MVC is Model-View-Controller: models handle data and rules, views render the UI, and controllers take requests and coordinate. A JSON API has no server-rendered views, so you mostly use models and controllers, plus routes. The JSON response is effectively the view.

**What does a typical Express project folder structure look like?**

- Before: A common layout is src/ with routes/ (URL patterns connected to controllers), controllers/ (request-handling logic), models/ (database schemas and data logic), middleware/ and utils/, plus app.js and server.js. Each folder has one responsibility, so a new person knows where to look. The exact names don't matter as much as being consistent. For bigger apps, many teams group by feature (users/, orders/) instead of by file type.
- After: A common layout is src/ with routes/, controllers/, models/, middleware/ and utils/, plus app.js and server.js. Each folder has one job, so a new person knows where to look. The exact names matter less than being consistent.

**Why split the code into app.js and server.js?**

- Before: app.js creates and configures the Express app (middleware, routers, error handler) and exports it. server.js imports it and calls listen, and also handles things like loading environment variables and connecting to the database. The split lets tests import the app and send requests with a tool like Supertest without opening a port. It also keeps everything about Express in one file and everything about running the process in another.
- After: app.js creates and configures the Express app (middleware, routers, error handler) and exports it. server.js imports it and calls listen, and loads environment variables and connects to the database. The split lets tests import the app and send requests with Supertest without opening a port.

**Where should business logic live, in the controller or elsewhere?**

- Before: Keep controllers thin: read input, call into other code, send the response. Rules about the data itself belong in the model or in a separate service module, so they can be reused by several controllers, scripts and tests without needing req and res. A common guideline is thin controllers and fat models, or a service layer once the logic grows past simple CRUD.
- After: Keep controllers thin: read input, call other code, send the response. Rules about the data belong in the model or a separate service module, so several controllers and tests can reuse them without needing req and res.

**How do you write an async controller that uses a database?**

- Before: Declare the handler async and await the database call: exports.getUsers = async (req, res) => { const users = await User.find(); res.json({ status: 'success', results: users.length, data: { users } }); }. async/await avoids nested callbacks and reads top to bottom. Errors need a plan: in Express 5 a rejected promise is forwarded to the error handler automatically, while in Express 4 you wrap the handler or use try/catch and call next(err).
- After: Declare the handler async and await the database call: exports.getUsers = async (req, res) => { const users = await User.find(); res.json({ status: 'success', data: { users } }); }. In Express 5 a rejected promise reaches the error handler automatically. In Express 4 you use try/catch and call next(err).

**How do you handle a controller looking up a document that doesn't exist?**

- Before: Check the result and respond with 404 instead of letting the code continue with null. For example: const user = await User.findById(req.params.id); if (!user) return next(new AppError('No user found with that ID', 404)). A 404 tells the client the resource doesn't exist, rather than suggesting the server broke. The return stops the handler from running the success code afterward.
- After: Check the result and respond with 404 instead of continuing with null: const user = await User.findById(req.params.id); if (!user) return next(new AppError('No user found with that ID', 404)). The return stops the success code from running.

## Express Middleware (03-middleware.md)

**What is middleware in Express?**

- Before: Middleware is a function with the signature (req, res, next) that runs between the incoming request and the final response. It can read or change req and res, end the request by sending a response, or call next() to pass control on. Express is basically a pipeline of middleware, and route handlers are the last stage. Typical uses are parsing bodies, logging, authentication, validation and error handling.
- After: Middleware is a function with the signature (req, res, next) that runs between the incoming request and the final response. It can change req and res, end the request by responding, or call next() to pass control on. Typical uses are parsing bodies, logging and authentication.

**How does a request move through the middleware stack?**

- Before: The middleware stack is every middleware and route registered on the app, in the order of registration. A request enters at the top and each function either responds or calls next(), which hands the same req and res to the next matching function. This continues until something sends a response. If nothing responds and the stack ends, Express sends a 404. Example flow: logger, body parser, auth check, route handler, response.
- After: Every middleware and route is registered in order. A request enters at the top, and each function either responds or calls next() to hand the same req and res to the next one. If nothing responds, Express sends a 404. Example: logger, body parser, auth check, route handler.

**What does next() do, and what happens if you forget to call it?**

- Before: next() hands control to the next matching middleware or route handler. If a middleware neither sends a response nor calls next(), the request hangs until the client times out, because Express waits forever. The opposite mistake is calling next() and also sending a response, which causes "Cannot set headers after they are sent". Calling next(err) with an argument skips straight to the error-handling middleware.
- After: next() hands control to the next middleware or route handler. If a middleware neither responds nor calls next(), the request hangs. Calling next(err) with an argument skips straight to the error-handling middleware.

**How do you add middleware to the app, and how do you scope it?**

- Before: app.use(fn) runs the middleware on every request. app.use('/api', fn) runs it only for paths starting with /api. You can also pass it to a single route before the handler, router.get('/me', protect, getMe), or to a whole router with router.use(fn). Choose the narrowest scope that fits, so, for example, authentication runs only on the routes that need it.
- After: app.use(fn) runs it on every request, and app.use('/api', fn) only for paths starting with /api. You can also put it before a single route handler, router.get('/me', protect, getMe), or on a router with router.use(fn). Use the narrowest scope that fits.

**Why does the order of middleware matter?**

- Before: Express runs middleware in the exact order it is registered, so anything a function depends on must be registered before it. The classic example is app.use(express.json()) placed before the routes: if it came after, req.body would be undefined in the handlers. The same goes for auth: a route registered before app.use(auth) skips the check completely and is public by accident. Likewise, a logger placed after a route that already responded never runs, and the 404 handler and error handler must come last.
- After: Express runs middleware in the order it is registered, so anything a function depends on must come first. For example, express.json() must be registered before the routes, or req.body is undefined. A route registered before your auth middleware is public by accident.

**What are the types of middleware in Express?**

- Before: Application-level middleware is registered with app.use or app.get. Router-level middleware is registered on an express.Router. Built-in middleware ships with Express: express.json, express.urlencoded and express.static. Third-party middleware comes from npm, such as morgan for logging, helmet for headers and cors. Error-handling middleware is the special four-argument kind. Custom middleware is anything you write yourself.
- After: Application-level middleware is registered with app.use. Router-level middleware is registered on an express.Router. Built-in middleware ships with Express, like express.json and express.static. Third-party middleware comes from npm, like morgan, helmet and cors. Error-handling middleware takes four arguments.

**Can a middleware end the request without calling next()?**

- Before: Yes, and that is how guards work. An authentication middleware that finds no valid token can respond immediately, for example res.status(401).json({ message: 'Not logged in' }), or call next(new AppError(...)), and the route handler never runs. Just make sure each code path either responds or calls next, and use return so the function doesn't continue.
- After: Yes, and that is how guards work. An auth middleware that finds no valid token can respond right away, for example res.status(401).json({ message: 'Not logged in' }), and the route handler never runs. Make sure every path either responds or calls next.

**How do you make a middleware that takes arguments, like restrictTo('admin')?**

- Before: Middleware must have the (req, res, next) signature, so you can't pass extra arguments directly. Instead, write a function that takes the arguments and returns the middleware. It's a closure: const restrictTo = (...roles) => (req, res, next) => { if (!roles.includes(req.user.role)) return next(new AppError('Forbidden', 403)); next(); }. Then use router.delete('/:id', restrictTo('admin'), remove). Rate limiters and body parsers are configured the same way.
- After: Middleware must have the (req, res, next) signature, so write a function that takes the arguments and returns the middleware: const restrictTo = (...roles) => (req, res, next) => { if (!roles.includes(req.user.role)) return next(new AppError('Forbidden', 403)); next(); }. Use it as router.delete('/:id', restrictTo('admin'), remove).

**How do you run middleware only in certain environments?**

- Before: Check process.env.NODE_ENV when registering it: if (process.env.NODE_ENV === 'development') { app.use(morgan('dev')); }. This keeps noisy request logging out of production while keeping it for local work. The check runs once at startup, not per request, so changing NODE_ENV needs a restart.
- After: Check process.env.NODE_ENV when registering it: if (process.env.NODE_ENV === 'development') { app.use(morgan('dev')); }. This keeps noisy request logging out of production while keeping it for local work.

**What is a sensible order for the global middleware stack in an API?**

- Before: A common order is: security headers (helmet), request logging, rate limiter, body parser with a size limit, data sanitization, parameter-pollution protection, static files, your routers, the catch-all 404 handler, and last the global error handler. Security and parsing steps come first so every route benefits, and the two error-related pieces come last because they only apply to requests nothing else handled.
- After: Security headers (helmet), logging, rate limiter, body parser, sanitization, your routers, then the 404 handler, and last the global error handler. Security and parsing come first so every route benefits. The error pieces come last because they only apply to requests nothing else handled.

**How do async functions behave as middleware?**

- Before: In Express 5, an async middleware or handler that throws or rejects is caught and forwarded to error-handling middleware automatically. In Express 4 it wasn't: a rejected promise became an unhandled rejection and the request hung, so you had to catch the error and call next(err), or wrap the function in a helper. Either way, remember to await the work before sending the response, and don't call next() before the async work is finished.
- After: In Express 5, an async middleware or handler that throws or rejects is caught and sent to the error-handling middleware automatically. In Express 4 it wasn't: the request would hang, so you had to catch the error and call next(err), or wrap the function in a helper. Either way, await your async work before sending the response.

## Error Handling in Express (04-error-handling.md)

**How does Express handle an error you throw inside a route handler?**

- Before: Express catches errors thrown synchronously in a handler and passes them to the error-handling middleware. If you have none, its built-in default handler responds with a 500 and, outside production, an HTML page containing the stack trace. To send an error from any middleware, including async code, call next(err). Anything passed to next that isn't the string 'route' is treated as an error, and Express skips all normal middleware until it reaches an error handler.
- After: Express catches errors thrown synchronously in a handler and passes them to the error-handling middleware. If you have none, its built-in default handler responds with a 500 and, outside production, a stack trace. To send an error from async code, call next(err). Express then skips all normal middleware until it reaches an error handler.

**What is error-handling middleware and how does Express recognize it?**

- Before: It's a middleware function with four parameters: (err, req, res, next). Express identifies it by its function length, so you must declare all four even if you never use next. Register it after all routes and other middleware. Example: app.use((err, req, res, next) => { res.status(err.statusCode || 500).json({ status: 'error', message: err.message }); }).
- After: It's a middleware function with four parameters: (err, req, res, next). Express recognizes it by those four parameters, so you must declare all four even if you don't use next. Register it after all routes: app.use((err, req, res, next) => { res.status(err.statusCode || 500).json({ message: err.message }); }).

**Why use one global error handler instead of handling errors in each controller?**

- Before: A global handler keeps response formatting in one place, so every error has the same shape and status logic. Controllers stay focused on the happy path and only call next(err) or throw. You avoid duplicated try/catch and res.status(500) code, and you can decide in one place what to log, what to hide in production and how to translate library errors, like database errors, into clean 4xx responses.
- After: A global handler keeps error formatting in one place, so every error has the same shape and status logic. Controllers stay focused on the happy path and just call next(err) or throw. It's also the one place to log errors and hide details in production.

**What's the difference between operational errors and programming errors?**

- Before: Operational errors are expected problems from the outside world that the app should handle gracefully: invalid user input, a resource not found, a failed request to another service, a database connection issue. Programming errors are bugs in the code, such as reading a property of undefined or a typo in a variable name. You send a helpful message and status for operational errors. For programming errors you log them and send a generic 500, because the details could leak internals and the app state may be unreliable.
- After: Operational errors are expected problems the app should handle: invalid user input, a resource not found, a failed call to another service. Programming errors are bugs, like reading a property of undefined. Send a helpful message for operational errors, and log bugs and send a generic 500 so internals don't leak.

**What is an AppError class, and why create one?**

- Before: AppError is a custom subclass of Error for operational errors, so every one carries the same fields: message, statusCode, a status string and an isOperational flag. Example: class AppError extends Error { constructor(message, statusCode) { super(message); this.statusCode = statusCode; this.status = statusCode >= 400 && statusCode < 500 ? 'fail' : 'error'; this.isOperational = true; Error.captureStackTrace(this, this.constructor); } }. The error handler can then tell your deliberate errors from unexpected bugs.
- After: AppError is a custom subclass of Error for expected errors, carrying a message, a statusCode and an isOperational flag: class AppError extends Error { constructor(message, statusCode) { super(message); this.statusCode = statusCode; this.isOperational = true; } }. The error handler can then tell your deliberate errors from unexpected bugs.

**What is catchAsync, and do you still need it?**

- Before: catchAsync is a wrapper that removes try/catch from async handlers in Express 4, where a rejected promise was not forwarded. It returns a new middleware that calls the handler and passes any rejection to next: const catchAsync = fn => (req, res, next) => fn(req, res, next).catch(next). In Express 5 this happens automatically, so the wrapper is unnecessary. You still see it in Express 4 codebases and interviews.
- After: catchAsync is a wrapper that removes try/catch from async handlers in Express 4, where rejected promises weren't forwarded: const catchAsync = fn => (req, res, next) => fn(req, res, next).catch(next). In Express 5 this happens automatically, so you don't need it, but you'll still see it in older code.

**Does wrapping a handler in try/catch with res.status(500).json({ message: error.message }) make a good error strategy?**

- Before: It stops the crash, but it has problems. It repeats the same block in every handler, always answers 500 even for bad input or a missing record, and sends raw error.message to the client, which can leak internal details like database or file paths. A better approach is to let errors propagate to a global handler, using AppError for expected cases, and send a generic message in production for unexpected ones.
- After: It stops the crash, but it repeats the same block in every handler, always answers 500 even for bad input or a missing record, and can leak internal details through error.message. Better to let errors reach a global handler and use AppError for expected cases.

**How do you handle requests to routes that don't exist?**

- Before: Add a catch-all middleware after all your routers that creates a 404 error and forwards it: app.use((req, res, next) => next(new AppError(`Can't find ${req.originalUrl} on this server`, 404))). It must come last, because Express runs middleware in order, and only requests nothing else handled should reach it. The older course form app.all('*', ...) throws in Express 5 because of the new path syntax; use app.all('/{*splat}', ...) or the pathless app.use above.
- After: Add a catch-all middleware after all your routers that creates a 404 error and forwards it: app.use((req, res, next) => next(new AppError(`Can't find ${req.originalUrl} on this server`, 404))). It must come last, because only requests nothing else handled should reach it. Note that app.all('*', ...) from older tutorials throws in Express 5.

**How should the global error handler behave differently in development and production?**

- Before: Check process.env.NODE_ENV. In development, send everything useful for debugging: status, message, the error object and err.stack. In production, send only a safe message. If err.isOperational is true, send its message and statusCode. If not, it's a bug: log it with console.error or a logger, and send a generic 500 like 'Something went wrong'. This stops stack traces and internals from reaching users.
- After: Check process.env.NODE_ENV. In development, send everything useful for debugging, including err.stack. In production, send a safe message only: for operational errors use the error's own message and status, and for bugs log them and send a generic 500. This keeps internals away from users.

**What default values should the error handler use?**

- Before: Errors from libraries and bugs don't have your fields, so default them: err.statusCode = err.statusCode || 500 and err.status = err.status || 'error'. That way any error, whether an AppError, a TypeError or a database error, produces a valid response. Better still, only trust a status code if it's an integer from 400 to 599.
- After: Errors from libraries and bugs don't have your fields, so default them: err.statusCode = err.statusCode || 500 and err.status = err.status || 'error'. That way any error, whether an AppError, a TypeError or a database error, produces a valid response.

**How do you turn Mongoose errors into friendly API responses?**

- Before: In the error handler, detect the known types and convert each into an AppError with a 400. A CastError (invalid id format) becomes `Invalid ${err.path}: ${err.value}`. A duplicate key error (err.code === 11000) becomes a message built from the duplicate value. A ValidationError becomes the field messages joined together: Object.values(err.errors).map(e => e.message).join('. '). Only do this in production mode, where the user needs a clean message.
- After: In the error handler, detect the known error types and turn each into an AppError with a 400. A CastError (invalid id), a duplicate key error (code 11000) and a ValidationError each get a clean message. The user then sees a readable message instead of a raw database error.

**What's a gotcha when copying an error object in the handler to convert it?**

- Before: Spreading an error, like const error = { ...err }, copies only its own enumerable properties. Properties like message and name come from the prototype or are non-enumerable, so error.name and error.message can be lost and your CastError check fails. Check err.name before copying, or create the copy with Object.create(err) and Object.assign, or build the AppError directly from the original err.
- After: Spreading an error, like const error = { ...err }, copies only its own enumerable properties. Properties like message and name are not copied, so a check like error.name === 'CastError' fails. Check err.name on the original error, or build the AppError directly from err.

**How do you read the duplicate value from a MongoDB duplicate key error?**

- Before: Read it from the error's keyValue property, which holds the field and value, for example { email: 'a@b.com' }. Many tutorials extract it from err.errmsg with a regex, but keyValue is more reliable and doesn't depend on the message text. Then respond with a 400 such as `Duplicate value for email: a@b.com. Please use another value.`
- After: Read it from the error's keyValue property, which holds the field and value, for example { email: 'a@b.com' }. Some tutorials pull it out of err.errmsg with a regex, but keyValue is more reliable. Then respond with a 400 such as `Duplicate value for email: a@b.com. Please use another value.`

**What should happen if the error handler runs after the response has started?**

- Before: If res.headersSent is true, you can't send a new response, so delegate to Express's default handler by calling next(err), which closes the connection. Writing if (res.headersSent) return next(err) at the top of a custom handler is the documented way to avoid a second "headers already sent" error from within the handler itself.
- After: If res.headersSent is true, you can't send a new response, so pass the error on to Express's default handler by calling next(err). Writing if (res.headersSent) return next(err) at the top of a custom handler avoids a second "headers already sent" error.

## Authentication in Express (05-authentication-in-express.md)

**Why put signup and login in an auth controller instead of the user controller?**

- Before: The user controller does CRUD on the user resource: list, read, update, delete. Signup, login and password reset are actions, not resources, so they live in an auth controller and auth router, usually at /signup, /login and /forgotPassword. These endpoints are not REST-style: they describe an action and mostly use POST. Separating them also lets you protect the user CRUD routes differently from the public auth routes.
- After: The user controller does CRUD on the user resource. Signup, login and password reset are actions, not resources, so they go in an auth controller and router, at paths like /signup and /login, mostly with POST. It also lets you protect the user CRUD routes differently from the public auth routes.

**What is the mass assignment risk in a signup handler, and how do you prevent it?**

- Before: If you pass req.body straight into User.create(req.body), a client can send extra fields such as role: 'admin' and promote themselves. Pick only the allowed fields: User.create({ name: req.body.name, email: req.body.email, password: req.body.password, passwordConfirm: req.body.passwordConfirm }). Admins are then created some other way, like editing the database, a seed script or a protected admin-only route. The same rule applies to any update handler.
- After: If you pass req.body straight into User.create(req.body), a client can send extra fields like role: 'admin' and promote themselves. Pick only the allowed fields: User.create({ name: req.body.name, email: req.body.email, password: req.body.password }). The same rule applies to update handlers.

**How do you implement signup with JWT in Express?**

- Before: Validate and create the user with only the allowed fields, hash the password (usually in a model pre-save hook, never storing it in plain text), sign a token, and respond with 201. Example: const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN }); res.status(201).json({ status: 'success', token, data: { user } }). Make sure the password field is not included in the returned user.
- After: Create the user with only the allowed fields, hash the password (usually in a model hook), sign a token and respond with 201: const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '90d' }); res.status(201).json({ token, data: { user } }). Never return the password.

**How does a login handler work, and why is its error message vague?**

- Before: Check that email and password were sent (400 if not), find the user by email with the password field included, and compare the password with the stored hash using bcrypt. If the user doesn't exist or the password is wrong, return the same 401 message, such as 'Incorrect email or password'. A specific message like 'no user with that email' tells attackers which emails are registered. On success, sign a JWT and send it.
- After: Check that email and password were sent, find the user by email, and compare the password with the stored hash using bcrypt. If the user doesn't exist or the password is wrong, return the same 401 'Incorrect email or password'. A specific message would tell attackers which emails are registered. On success, sign and send a JWT.

**What does the protect middleware do, step by step?**

- Before: It blocks access unless the request has a valid token for a current user. Steps: 1) read the token from the Authorization: Bearer header or a cookie, 401 if missing; 2) verify the signature and expiry with jwt.verify, 401 if it fails; 3) check the user still exists; 4) check the user didn't change their password after the token was issued, by comparing iat to the password-changed time; 5) set req.user and call next(). Steps 3 and 4 are easy to forget and matter a lot.
- After: It blocks access unless the request has a valid token for a current user. 1) Read the token from the Authorization: Bearer header or a cookie, 401 if missing. 2) Verify it with jwt.verify, 401 if invalid. 3) Check the user still exists. 4) Check they didn't change their password after the token was issued. 5) Set req.user and call next().

**Why check that the user still exists and hasn't changed their password after the token was issued?**

- Before: A JWT stays valid until it expires, even if things changed on the server. If the user was deleted or deactivated, their old token would still pass the signature check. If they changed their password because their account was compromised, a stolen token should stop working. So protect loads the user again and compares the token's iat to the password-changed timestamp, rejecting tokens issued before the change.
- After: A JWT stays valid until it expires, even if things changed on the server. A deleted user's old token would still pass, and a token stolen before a password change should stop working. So protect reloads the user and rejects tokens issued before the password change.

**How do you send the JWT in a cookie instead of the JSON body?**

- Before: Use res.cookie(name, value, options): res.cookie('jwt', token, { expires: new Date(Date.now() + days * 24 * 60 * 60 * 1000), httpOnly: true, secure: process.env.NODE_ENV === 'production' }). httpOnly stops JavaScript in the page from reading it, which limits XSS damage. secure sends it only over HTTPS, so it is only set in production, because plain-HTTP localhost would drop the cookie. Behind a proxy, set app.set('trust proxy', 1) so Express knows the connection was HTTPS.
- After: Use res.cookie: res.cookie('jwt', token, { expires: new Date(Date.now() + days * 24 * 60 * 60 * 1000), httpOnly: true, secure: process.env.NODE_ENV === 'production' }). httpOnly stops page JavaScript from reading the cookie, which limits XSS damage. secure sends it only over HTTPS.

**How do you read cookies in Express, and how do you log out when using cookies?**

- Before: Express doesn't parse cookies by default; add the cookie-parser middleware, then read req.cookies.jwt. Since an httpOnly cookie can't be removed by client JavaScript, logout is a server route that clears it: res.clearCookie('jwt') or overwriting it with a short expiry, with the same options (path, domain) it was set with. Stateless JWTs can't be revoked server-side without extra work, so keep expiry short.
- After: Add the cookie-parser middleware, then read req.cookies.jwt. Since client JavaScript can't remove an httpOnly cookie, logout is a server route that clears it with res.clearCookie('jwt'). Because JWTs can't easily be revoked, keep their expiry short.

**How does a logged-in user change their own password?**

- Before: Use a protected route, such as PATCH /updateMyPassword, that asks for the current password as well as the new one. Load the user with their password, compare the current password with bcrypt, and if it matches set the new password and call save(), not findByIdAndUpdate, so the validators and the password-hashing hook run. Then issue a new JWT, since the old tokens are now invalid.
- After: Use a protected route, such as PATCH /updateMyPassword, that asks for the current password and the new one. Compare the current password with bcrypt, then set the new one and call save(), not findByIdAndUpdate, so the hashing hook runs. Then issue a new JWT.

**How does a forgot-password flow work?**

- Before: Two steps. 1) POST /forgotPassword with an email: find the user, generate a random reset token, store a hash of it and an expiry (like 10 minutes) on the user, and email a link containing the plain token. 2) PATCH /resetPassword/:token with the new password: hash the incoming token, find the user with that hash whose expiry is in the future, set the new password, clear the token fields, and log them in with a new JWT.
- After: Two steps. 1) POST /forgotPassword with an email: generate a random reset token, store a hash of it and a short expiry on the user, and email a link with the plain token. 2) PATCH /resetPassword/:token with the new password: hash the token, find the user with that hash and an unexpired time, set the password and clear the token fields.

**Why is the reset token stored hashed, and how is it generated?**

- Before: Generate it with crypto.randomBytes(32).toString('hex'), a cryptographically secure source. Store only its SHA-256 hash in the database and send the plain token by email. If the database leaks, an attacker holds hashes they can't use as links. When the user clicks the link, hash the token from the URL and look up that hash. A fast hash like SHA-256 is fine here because the token is long and random, unlike a password.
- After: Generate it with crypto.randomBytes(32).toString('hex'), store only its hash in the database, and email the plain token. If the database leaks, the attacker has hashes they can't use as links. When the user clicks the link, hash the token from the URL and look up that hash.

**What conditions must hold to accept a password reset?**

- Before: The user must exist with a matching hashed token, and the token must not have expired: User.findOne({ passwordResetToken: hashed, passwordResetExpires: { $gt: Date.now() } }). If not, respond with 400. After setting the new password, delete passwordResetToken and passwordResetExpires so the link is single-use, then log the user in by sending a new JWT.
- After: The user must exist with a matching hashed token, and the token must not be expired: User.findOne({ passwordResetToken: hashed, passwordResetExpires: { $gt: Date.now() } }). If not, respond with 400. After setting the new password, clear the token fields so the link is single-use.

**How do you send the reset email, and what if sending fails?**

- Before: Use Nodemailer: create a transporter with your SMTP settings, define the options (from, to, subject, text), and call transporter.sendMail(options). In development, use a test inbox like Mailtrap so no real emails go out; in production use a real provider. If sending fails, clear the reset token and expiry on the user, save, and respond with an error so the user isn't left with a token they never received.
- After: Use Nodemailer: create a transporter with your SMTP settings and call transporter.sendMail with from, to, subject and text. In development use a test inbox like Mailtrap. If sending fails, clear the reset token and expiry on the user and respond with an error.

**How should the forgot-password response avoid revealing which emails are registered?**

- Before: Return the same success message whether or not the email exists, for example 'If that email is registered, a reset link has been sent'. If you answer 404 for unknown emails, an attacker can use the form to test which addresses have accounts. Doing the same work (or sending the email in the background) in both cases also avoids a timing difference. Combine this with rate limiting on the route.
- After: Return the same success message whether or not the email exists, like 'If that email is registered, a reset link has been sent'. A 404 for unknown emails would let an attacker test which addresses have accounts. Adding rate limiting to the route helps too.

**Should the request wait for the email to be sent?**

- Before: For a reset email, awaiting is reasonable, because you want to tell the user if it failed and then roll back the token. For emails that are not critical, like a welcome email, don't make the response wait: call the send function without awaiting and handle its rejection with .catch so it logs and doesn't crash. Never leave a promise unhandled. For serious volume, move email to a background queue.
- After: For a reset email, yes, because you want to tell the user if it failed and roll back the token. For non-critical emails like a welcome email, don't wait: call the send function without awaiting, and add .catch so a failure is logged and doesn't crash the app.

## Authorization and Route Protection (06-authorization-and-route-protection.md)

**What's the difference between authentication and authorization, and how do they map to Express middleware?**

- Before: Authentication is proving who the user is; authorization is deciding what they may do. In Express you usually implement them as two middleware: protect (authentication: verifies the token and sets req.user) and restrictTo (authorization: checks req.user's role). They run in that order, because restrictTo needs req.user. Failing authentication gives 401, failing authorization gives 403.
- After: Authentication is proving who the user is; authorization is deciding what they may do. In Express these are usually two middleware: protect (verifies the token and sets req.user) and restrictTo (checks the role). They run in that order. Failing authentication gives 401, failing authorization gives 403.

**How would you implement role-based access with a restrictTo middleware?**

- Before: Store a role on the user (for example default 'user'), then write a function that takes the allowed roles and returns middleware: const restrictTo = (...roles) => (req, res, next) => { if (!roles.includes(req.user.role)) return next(new AppError('You do not have permission to perform this action', 403)); next(); }. Use it after protect: router.delete('/:id', protect, restrictTo('admin', 'lead-guide'), deleteTour).
- After: Store a role on the user, then write a function that takes the allowed roles and returns middleware: const restrictTo = (...roles) => (req, res, next) => { if (!roles.includes(req.user.role)) return next(new AppError('No permission', 403)); next(); }. Use it after protect: router.delete('/:id', protect, restrictTo('admin'), deleteTour).

**How do you protect a whole group of routes at once?**

- Before: Use router.use(protect). Because middleware runs in order, every route defined after that line in the router requires a logged-in user, while routes defined above it stay public. For example, put login and signup first, then router.use(protect), then everything else. You can add a second line, router.use(restrictTo('admin')), to make all the remaining routes admin-only.
- After: Use router.use(protect). Middleware runs in order, so every route defined after that line requires a logged-in user, while routes above it stay public. Put login and signup first, then router.use(protect), then the rest.

**How would you decide which routes of a resource should be public?**

- Before: Think about who needs each operation. Reading a public catalog, like products or articles, is often open to everyone so no middleware is needed. Creating, updating and deleting need protect plus a role or ownership check. Personal data, like a user's own profile or orders, needs protect and a check that the data belongs to them. Write the routes in that order, from open to most restricted.
- After: Think about who needs each operation. Reading a public catalog is often open to everyone. Creating, updating and deleting need protect plus a role or ownership check. Personal data, like a user's own orders, needs protect and a check that the data belongs to them.

**Why are role checks not enough for user-owned resources?**

- Before: A role says what kind of user someone is, not which records are theirs. If any logged-in user can PATCH /reviews/:id, then user A can edit user B's review. You need an ownership check as well: load the document and compare its owner id with req.user.id, returning 403 unless they match or the user is an admin. Without this you have a broken access control (IDOR) bug, one of the most common vulnerabilities.
- After: A role says what kind of user someone is, not which records are theirs. If any logged-in user can PATCH /reviews/:id, user A can edit user B's review. Also compare the document's owner id with req.user.id and return 403 unless they match or the user is an admin. Skipping this is a broken access control bug.

**How do you stop a user from updating restricted fields in a "update me" route?**

- Before: Pick the allowed fields from req.body with a helper before updating, and reject password changes on that route. Example: const filtered = pick(req.body, ['name', 'email']); await User.findByIdAndUpdate(req.user.id, filtered, { new: true, runValidators: true }). Using the id from req.user means a user can only edit themselves, and picking fields means they can't change role or password-related fields.
- After: Pick only the allowed fields from req.body before updating: const filtered = pick(req.body, ['name', 'email']); await User.findByIdAndUpdate(req.user.id, filtered, { new: true, runValidators: true }). Using req.user.id means they can only edit themselves, and picking fields means they can't change their role.

**Where do you put the authorization rule: in the route file or inside the controller?**

- Before: Prefer the route file, as middleware, for rules that depend only on the user's role, because a reader sees access rules next to the path. Put checks that need the data (ownership, state of the record) in a middleware that loads the record or in the controller or service, since they need a database lookup. Whichever you choose, apply it consistently, and fail closed: deny by default.
- After: Put rules that depend only on the role in the route file as middleware, so access rules sit next to the path. Put checks that need the data, like ownership, in a middleware that loads the record or in the controller. Either way, deny by default.

**What happens to the req.user object after protect runs, and why is it useful?**

- Before: protect attaches the loaded user document to req.user, so every later middleware and handler can read the current user's id and role without another lookup. Example: Review.create({ ...fields, user: req.user.id }) records the author from the token, not from the body, so a client can't post as someone else. It's the standard way to pass authentication results down the chain.
- After: protect attaches the loaded user to req.user, so later middleware and handlers can read the current user's id and role without another lookup. Example: Review.create({ ...fields, user: req.user.id }) takes the author from the token, not the body, so nobody can post as someone else.

## Handler Factories, Nested Routes and the /me Pattern (07-reusable-handlers-and-nested-resources.md)

**What is a handler factory, and what problem does it solve?**

- Before: A handler factory is a function that takes a model and returns a ready-made Express handler. Most CRUD controllers do the same thing for each resource, so instead of writing getAllUsers, getAllTours and getAllReviews separately, you write getAll(Model) once. Example: exports.deleteOne = Model => async (req, res, next) => { const doc = await Model.findByIdAndDelete(req.params.id); if (!doc) return next(new AppError('No document found with that ID', 404)); res.status(204).json({ status: 'success', data: null }); }. It works because of closures.
- After: A handler factory is a function that takes a model and returns a ready-made Express handler. CRUD controllers repeat for every resource, so instead of writing getAllUsers, getAllTours and so on, you write getAll(Model) once. Example: exports.deleteOne = Model => async (req, res, next) => { const doc = await Model.findByIdAndDelete(req.params.id); if (!doc) return next(new AppError('Not found', 404)); res.status(204).send(); }.

**How does a generic getOne handle models that need populate?**

- Before: Give the factory an optional second argument with populate options and apply it only when provided. Build the query first and await it last: let query = Model.findById(req.params.id); if (popOptions) query = query.populate(popOptions); const doc = await query. A Mongoose query isn't executed until awaited, so you can add populate conditionally, and one factory can serve models with and without relations.
- After: Give the factory an optional second argument with populate options and apply it only when provided: let query = Model.findById(req.params.id); if (popOptions) query = query.populate(popOptions); const doc = await query. A Mongoose query only runs when awaited, so you can add populate conditionally.

**How does a generic getAll support filtering, sorting and pagination?**

- Before: The factory builds a query from req.query using a helper (the course calls it APIFeatures) that chains filter(), sort(), limitFields() and paginate() on top of Model.find(). Because it lives in the factory, every resource gets the same query-string features for free. Whitelist which fields clients can filter and sort on, and cap the page size, so a client can't request millions of documents.
- After: The factory builds a query from req.query using a helper class that chains filter(), sort(), limitFields() and paginate() on Model.find(). Every resource then gets the same query-string features. Cap the page size so a client can't request millions of documents.

**Why would you move query-string handling into a reusable class, and how does method chaining work in it?**

- Before: Filtering, sorting, field limiting and pagination are the same for every resource, so a class keeps them out of controllers and lets tours, users and reviews share them. It takes a Mongoose query, such as Tour.find(), and the request's query string. Each method changes the query and returns this, so calls chain: new APIFeatures(Tour.find(), req.query).filter().sort().limitFields().paginate(). The controller awaits features.query at the end.
- After: Filtering, sorting and pagination are the same for every resource, so a class keeps them out of controllers. It takes a query and the query string, and each method changes the query and returns this, so calls chain: new APIFeatures(Tour.find(), req.query).filter().sort().paginate().

**Why shouldn't a reusable query helper execute the query itself?**

- Before: If it awaited the query inside, it would be fixed to one resource and one result shape, and callers couldn't add their own conditions, such as a nested route filter, before execution. Leaving the Query object unexecuted keeps the helper generic: it only builds up the query, and the controller decides when to await it. This works because a Mongoose query runs only when it is awaited.
- After: If it awaited the query inside, callers couldn't add their own conditions first, like a nested route filter. Leaving the query unexecuted keeps the helper generic: it only builds the query, and the controller decides when to await it.

**What are nested routes, and why would you use them?**

- Before: A nested route expresses a parent-child relationship in the URL, like GET /tours/:tourId/reviews for the reviews of one tour, or POST /tours/:tourId/reviews to add one. It shows the relationship clearly and gives the child handler the parent's id from the path rather than the body. Keep nesting to one or two levels, because deeper URLs get unwieldy.
- After: A nested route puts a parent-child relationship in the URL, like GET /tours/:tourId/reviews for the reviews of one tour. It shows the relationship clearly and gives the handler the parent's id from the path. Keep nesting to one or two levels.

**How do you implement nested routes in Express without duplicating handlers?**

- Before: Mount the child router under the parent path: tourRouter.use('/:tourId/reviews', reviewRouter). Then create the child router with express.Router({ mergeParams: true }), which lets it see req.params.tourId from the parent route. The same review handlers now serve both /reviews and /tours/:tourId/reviews. Without mergeParams, tourId is undefined in the child.
- After: Mount the child router under the parent path: tourRouter.use('/:tourId/reviews', reviewRouter). Create the child router with express.Router({ mergeParams: true }) so it can see req.params.tourId. The same review handlers then serve both /reviews and /tours/:tourId/reviews.

**How do you make a getAll handler work for both /reviews and /tours/:tourId/reviews?**

- Before: Build a filter from the params before querying: const filter = req.params.tourId ? { tour: req.params.tourId } : {}; const docs = await Model.find(filter). When tourId is present the results are restricted to that tour, and otherwise it returns all reviews. Keeping this small conditional in the handler, or in a small middleware before the factory, lets the generic function handle both URLs.
- After: Build a filter from the params before querying: const filter = req.params.tourId ? { tour: req.params.tourId } : {}; const docs = await Model.find(filter). With a tourId the results are limited to that tour, and otherwise you get all reviews.

**How do you set the parent id when creating a nested resource?**

- Before: Take it from the URL and the logged-in user, not from the body. A small middleware before the create handler does it: if (!req.body.tour) req.body.tour = req.params.tourId; req.body.user = req.user.id; next(). Setting the author from req.user stops a client posting as someone else. The fallback to req.body.tour allows the plain /reviews route to still work if you want that.
- After: Take it from the URL and the logged-in user, not the body. A small middleware before the create handler does it: if (!req.body.tour) req.body.tour = req.params.tourId; req.body.user = req.user.id; next(). Setting the author from req.user stops a client posting as someone else.

**What is the /me pattern, and how do you implement it with a generic getOne?**

- Before: /me lets a logged-in user read their own record without knowing or sending an id. Add a small middleware that sets req.params.id = req.user.id, then reuse the existing handler: router.get('/me', protect, getMe, getUser). The order matters: protect sets req.user, getMe copies the id, and the factory handler runs unchanged. Register it before '/:id', or 'me' will be treated as an id.
- After: /me lets a logged-in user read their own record without sending an id. Add a middleware that sets req.params.id = req.user.id, then reuse the existing handler: router.get('/me', protect, getMe, getUser). Register it before '/:id', or 'me' will be treated as an id.

**How do you implement a "delete my account" endpoint as a soft delete?**

- Before: Mark the user inactive instead of removing the document: await User.findByIdAndUpdate(req.user.id, { active: false }); res.status(204).json({ status: 'success', data: null }). 204 means success with no body. A soft delete keeps the data for audits and lets you restore an account, but then every query that lists users must exclude inactive ones, typically with a query middleware in the model, and login must reject them.
- After: Mark the user inactive instead of removing the document: await User.findByIdAndUpdate(req.user.id, { active: false }); res.status(204).send(). A soft delete keeps the data and lets you restore the account, but queries that list users must then exclude inactive ones.

**Is DELETE the right method for a soft delete, given the document still exists?**

- Before: Yes. HTTP methods describe what the client is asking for, not how the server stores the data. From the client's side the account is gone and can't be accessed, so DELETE /me fits, and 204 is the right response. How the server removes it, whether a hard delete or a flag, is an implementation detail. If you'd rather expose the flag, PATCH with a status field also works.
- After: Yes. HTTP methods describe what the client is asking for, not how the server stores the data. From the client's side the account is gone, so DELETE /me fits and 204 is the right response. Whether the server uses a hard delete or a flag is an implementation detail.

**When should you not use a handler factory?**

- Before: When a resource's logic differs enough that you'd be adding flags and special cases to the factory to make it fit: custom validation, side effects like sending email, multiple models in one request, or special response shapes. Write a plain controller for those. A factory that grows many options is harder to follow than a few separate functions. Also, authorization still has to be added in the routes, since a factory only does the data work.
- After: When a resource's logic differs enough that you'd keep adding flags and special cases to the factory: custom validation, side effects like sending email, or several models in one request. Write a plain controller instead. A factory with many options is harder to read than a few separate functions.

## Security Middleware in Express (08-security-middleware.md)

**What does helmet do, and where do you put it?**

- Before: helmet is middleware that sets a group of security-related HTTP response headers, such as Strict-Transport-Security, X-Content-Type-Options and Content-Security-Policy, and removes X-Powered-By. These headers reduce risks like clickjacking, MIME sniffing and some XSS. Add app.use(helmet()) at the very top of the stack so every response, including errors and static files, gets the headers. It's a baseline, not a full defense; the Content-Security-Policy may need tuning for your frontend.
- After: helmet is middleware that sets security-related HTTP response headers, such as Content-Security-Policy and X-Content-Type-Options. They reduce risks like clickjacking and some XSS. Add app.use(helmet()) at the top of the stack so every response gets the headers. It's a baseline, not a full defense.

**How do you add rate limiting to an Express API?**

- Before: Use express-rate-limit: import { rateLimit } from 'express-rate-limit'; const limiter = rateLimit({ windowMs: 60 * 60 * 1000, limit: 100, message: 'Too many requests, try again later' }); app.use('/api', limiter). It counts requests per client IP in the window and, once exceeded, responds with 429 Too Many Requests. Apply a much stricter limiter to login and password reset routes to slow brute-force attacks. In older versions the option is named max instead of limit.
- After: Use express-rate-limit: const limiter = rateLimit({ windowMs: 60 * 60 * 1000, limit: 100 }); app.use('/api', limiter). It counts requests per client IP, and once the limit is exceeded it responds with 429 Too Many Requests. Use a stricter limiter on login routes to slow brute-force attacks.

**What's a common mistake when rate limiting behind a proxy or load balancer?**

- Before: Every request appears to come from the proxy's IP, so all users share one counter and get blocked together. Tell Express to trust the proxy with app.set('trust proxy', 1) so req.ip uses the real client address from X-Forwarded-For. Set the number of hops correctly, because trusting too much lets clients forge the header and dodge the limit. Also, the default store is in memory, so with several server instances use a shared store like Redis.
- After: Every request appears to come from the proxy's IP, so all users share one counter and get blocked together. Fix it with app.set('trust proxy', 1) so Express uses the real client address. Set the number of proxies correctly, because trusting too much lets clients fake their IP.

**How do you limit the size of the request body, and why?**

- Before: Pass a limit option to the parser: app.use(express.json({ limit: '10kb' })). Requests with larger bodies are rejected with 413. Without a limit an attacker can send huge payloads that waste memory and CPU. The default is 100kb. Raise it only for routes that really need it, such as file upload routes, which should use a dedicated upload middleware instead.
- After: Pass a limit option to the parser: app.use(express.json({ limit: '10kb' })). Larger bodies are rejected with 413. Without a limit, an attacker can send huge payloads that waste memory and CPU.

**What does data sanitization mean, and where does it go in the middleware order?**

- Before: Sanitization cleans incoming data so it can't be used to attack the app or database, for example trimming whitespace, escaping HTML or stripping $ operators. It must run after the body parser, since it inspects req.body, and before the routes that use it. It complements, not replaces, validating against a schema. For MongoDB, the old express-mongo-sanitize package is unmaintained and breaks on Express 5, where req.query is read-only. Prefer schema validation, which rejects object values where strings are expected, plus Mongoose's sanitizeFilter option.
- After: Sanitization cleans incoming data so it can't attack the app or database, for example by escaping HTML or stripping $ operators. It runs after the body parser and before the routes. It complements, but doesn't replace, validating input against a schema.

**How do you defend against XSS in an Express API?**

- Before: The course used xss-clean, which strips HTML from input, but it is deprecated and unmaintained, so don't use it in new projects. Better approaches: escape output when rendering instead of mangling input, sanitize HTML only where you accept it with a maintained library such as sanitize-html or DOMPurify, validate input shapes, set a Content-Security-Policy through helmet, and keep auth cookies httpOnly. A JSON API mostly needs correct Content-Type headers and safe handling in the frontend.
- After: Escape output when rendering instead of mangling input, and sanitize HTML only where you accept it, with a maintained library like sanitize-html or DOMPurify. Also set a Content-Security-Policy through helmet and keep auth cookies httpOnly. The old xss-clean package is deprecated, so avoid it.

**What is HTTP parameter pollution, and what does hpp do?**

- Before: Parameter pollution is when a request repeats a query parameter, like ?sort=price&sort=name. Express turns it into an array, which can break code that expects a string, or bypass checks. The hpp middleware keeps only the last value of each repeated parameter, so ?sort=price&sort=name becomes name. Because some parameters are meant to repeat, hpp({ whitelist: ['duration', 'price'] }) allows chosen names to stay arrays. Place hpp after the body parser and the sanitizing middleware.
- After: Parameter pollution is when a request repeats a query parameter, like ?sort=price&sort=name. Express turns it into an array, which can break code that expects a string. The hpp middleware keeps only the last value, and hpp({ whitelist: ['price'] }) lets chosen names stay arrays.

**How do you enable CORS in an Express API?**

- Before: Install the cors package and add it as middleware before your routes: import cors from 'cors'; app.use(cors({ origin: 'https://myapp.com', credentials: true })). It adds the Access-Control-Allow-* headers that tell browsers which other origins may call the API. Don't use a wildcard origin together with credentials, and don't copy any origin back blindly. Remember CORS is enforced by the browser; it does not protect the API from tools like curl.
- After: Install the cors package and add it before your routes: app.use(cors({ origin: 'https://myapp.com', credentials: true })). It adds the headers that tell browsers which other origins may call the API. CORS is enforced by the browser, so it doesn't protect the API from tools like curl.

**Why validate input in Express, and how would you do it?**

- Before: Validate everything from req.body, req.query and req.params before using it, because the client can send anything, including wrong types and extra fields. Use a schema library such as Zod, Joi or express-validator, typically in a middleware that runs before the controller: parse the data, return a 400 with the error details on failure, and replace req.body with the cleaned result. This also blocks mass assignment, as unknown fields are dropped.
- After: The client can send anything, including wrong types and extra fields, so validate req.body, req.query and req.params before using them. Use a schema library like Zod, Joi or express-validator in a middleware before the controller, and return 400 with the errors on failure.

**In what order would you register security middleware in an API?**

- Before: helmet first, so every response gets its headers; then the rate limiter on /api; then the body parser with a size limit; then sanitizing and validation; then hpp; and then the routers. After them come the 404 handler and the error handler. Putting the rate limiter before body parsing means abusive requests are rejected before you spend time reading their bodies.
- After: helmet first, so every response gets its headers; then the rate limiter; then the body parser with a size limit; then sanitizing and validation; then hpp; then the routers. The 404 and error handlers come last.

**You need validation for a new endpoint, but the codebase already uses a validation library. How do you choose?**

- Before: Follow what the codebase already uses. Consistency beats a "better" library: the team already knows it, the error format matches, and you avoid two validators doing the same job. In existing Express code you'll often meet express-validator or Joi. For a new project, choose a schema library like Zod, which also infers TypeScript types from the schema. Either way, validate in middleware before the controller and return 400 with field-level errors.
- After: Follow what the codebase already uses. Consistency beats a "better" library: the team already knows it and the error format matches. For a brand-new project, a schema library like Zod is a good choice, since it also gives you TypeScript types.

## Fixing Broken Express Handlers (09-fixing-broken-express-handlers.md)

**GET /users/:id returns 200 with null when the user doesn't exist. How do you fix it?**

- Before: Return 404 when the lookup finds nothing, and return early so the success code doesn't run: const user = await User.findById(req.params.id); if (!user) return res.status(404).json({ error: 'User not found' }); res.json(user). Two details worth mentioning. A malformed id usually throws a cast or validation error, which should become a 400, not a 500. And a list endpoint with no matches is different: it returns 200 with an empty array, because the collection itself exists.
- After: Return 404 when the lookup finds nothing, and return early so the success code doesn't run: const user = await User.findById(req.params.id); if (!user) return res.status(404).json({ error: 'User not found' }); res.json(user). A list endpoint with no matches is different: it returns 200 with an empty array.

**You're adding POST /tasks. How do you validate the request and return the right creation response?**

- Before: Validate the body against a schema, return 400 if it fails, create the record, then answer 201 Created with the new resource. With Zod: const parsed = taskSchema.safeParse(req.body); if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() }); const task = await Task.create(parsed.data); res.status(201).location(`/tasks/${task.id}`).json(task). Use parsed.data, not req.body, so unknown fields are dropped. In Express 5 a rejected await reaches the error handler by itself; in Express 4 you wrap it in try/catch and call next(err).
- After: Validate the body, return 400 if it fails, create the record and answer 201 Created. With Zod: const parsed = taskSchema.safeParse(req.body); if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() }); const task = await Task.create(parsed.data); res.status(201).json(task). Use parsed.data, not req.body, so unknown fields are dropped.

**How do you safely parse page and limit for GET /products?page=2&limit=20?**

- Before: Query values are strings the client controls, so convert them, set defaults and clamp them to safe bounds: const page = Math.max(parseInt(req.query.page, 10) || 1, 1); const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 20, 1), 100); const skip = (page - 1) * limit. This keeps NaN, negative numbers and limit=1000000 away from the database. A Zod schema like z.coerce.number().int().min(1).max(100).default(20) does the same and returns a 400 for bad input instead of silently correcting it.
- After: Query values are strings the client controls, so convert them, set defaults and clamp them: const page = Math.max(parseInt(req.query.page, 10) || 1, 1); const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 20, 1), 100); const skip = (page - 1) * limit. This keeps NaN, negatives and huge limits away from the database.

**A PATCH /users/:id endpoint spreads req.body into the database update. How do you make it safe?**

- Before: That is mass assignment: a client can send role: 'admin' or any other field and have it saved. Build the update only from fields you allow, or validate with a strict schema that rejects unknown keys (Zod's .strict()). For example: const allowed = ['name', 'bio']; const updates = Object.fromEntries(Object.entries(req.body).filter(([k]) => allowed.includes(k))); await User.findByIdAndUpdate(req.params.id, { $set: updates }, { runValidators: true }). Also check that req.user is that user or an admin, or anyone can edit anyone.
- After: That is mass assignment: a client can send role: 'admin' and have it saved. Build the update only from allowed fields: const updates = { name: req.body.name, bio: req.body.bio }; await User.findByIdAndUpdate(req.params.id, updates, { runValidators: true }). Also check that req.user is that user or an admin.

**An Express route sometimes throws "Cannot set headers after they are sent". How do you debug and fix it?**

- Before: It means the code tried to send a second response to the same request. Look for the usual causes: a missing return after res.json() or res.status().send(), so the code keeps going and responds again; calling next() and also sending a response; responding inside a callback after the route already responded; and sending in the try block and again in the catch. Fix it by making sure every path responds exactly once, usually by writing return res.json(...) and return next(err).
- After: It means the code tried to send a second response to the same request. Look for a missing return after res.json(), calling next() and also responding, or sending in the try block and again in the catch. Make sure every path responds exactly once, usually with return res.json(...) or return next(err).

**One request to an Express app stays pending forever with no response. What do you check?**

- Before: Something never responds and never calls next(). Check three things. First, a route or middleware that does neither, for example an if branch with no else. Second, in Express 4, an async handler that throws without being caught, so no error response is ever sent; Express 5 forwards the rejection. Third, an awaited promise that never settles, such as a database or external API call with no timeout. Add timeouts to outgoing calls so a slow dependency becomes an error instead of a hang.
- After: Something never responds and never calls next(). Check for a route or middleware branch that does neither, like an if with no else. In Express 4, also check for an async handler that threw without being caught. Finally, look for an awaited call to a database or API that never finishes, and add timeouts.

