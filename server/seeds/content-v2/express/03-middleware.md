# Set: Express Middleware
Description: What middleware is, how next() and ordering work, the kinds of middleware, and how to write your own, including middleware that takes arguments.

Q: What is middleware in Express?
A: Middleware is a function with the signature (req, res, next) that runs between the incoming request and the final response. It can change req and res, end the request by responding, or call next() to pass control on. Typical uses are parsing bodies, logging and authentication.

Q: How does a request move through the middleware stack?
A: Every middleware and route is registered in order. A request enters at the top, and each function either responds or calls next() to hand the same req and res to the next one. If nothing responds, Express sends a 404. Example: logger, body parser, auth check, route handler.

Q: What does next() do, and what happens if you forget to call it?
A: next() hands control to the next middleware or route handler. If a middleware neither responds nor calls next(), the request hangs. Calling next(err) with an argument skips straight to the error-handling middleware.

Q: How do you add middleware to the app, and how do you scope it?
A: app.use(fn) runs it on every request, and app.use('/api', fn) only for paths starting with /api. You can also put it before a single route handler, router.get('/me', protect, getMe), or on a router with router.use(fn). Use the narrowest scope that fits.

Q: Why does the order of middleware matter?
A: Express runs middleware in the order it is registered, so anything a function depends on must come first. For example, express.json() must be registered before the routes, or req.body is undefined. A route registered before your auth middleware is public by accident.

Q: What are the types of middleware in Express?
A: Application-level middleware is registered with app.use. Router-level middleware is registered on an express.Router. Built-in middleware ships with Express, like express.json and express.static. Third-party middleware comes from npm, like morgan, helmet and cors. Error-handling middleware takes four arguments.

Q: How do you write a custom middleware function?
A: Write a function with (req, res, next), do the work and call next(). Example: const requestTime = (req, res, next) => { req.requestTime = new Date().toISOString(); next(); }; app.use(requestTime). It's common to attach computed values to req so that later middleware and handlers can use them, as authentication does with req.user.

Q: Can a middleware end the request without calling next()?
A: Yes, and that is how guards work. An auth middleware that finds no valid token can respond right away, for example res.status(401).json({ message: 'Not logged in' }), and the route handler never runs. Make sure every path either responds or calls next.

Q: How do you make a middleware that takes arguments, like restrictTo('admin')?
A: Middleware must have the (req, res, next) signature, so write a function that takes the arguments and returns the middleware: const restrictTo = (...roles) => (req, res, next) => { if (!roles.includes(req.user.role)) return next(new AppError('Forbidden', 403)); next(); }. Use it as router.delete('/:id', restrictTo('admin'), remove).

Q: How do you run middleware only in certain environments?
A: Check process.env.NODE_ENV when registering it: if (process.env.NODE_ENV === 'development') { app.use(morgan('dev')); }. This keeps noisy request logging out of production while keeping it for local work.

Q: What is a sensible order for the global middleware stack in an API?
A: Security headers (helmet), logging, rate limiter, body parser, sanitization, your routers, then the 404 handler, and last the global error handler. Security and parsing come first so every route benefits. The error pieces come last because they only apply to requests nothing else handled.

Q: How do async functions behave as middleware?
A: In Express 5, an async middleware or handler that throws or rejects is caught and sent to the error-handling middleware automatically. In Express 4 it wasn't: the request would hang, so you had to catch the error and call next(err), or wrap the function in a helper. Either way, await your async work before sending the response.

Q: What's the difference between app.use() and app.get() for middleware?
A: app.use(path, fn) matches any HTTP method and matches the path as a prefix, so '/api' also matches /api/users. app.get(path, fn) matches only GET requests and the exact path. Use app.use for cross-cutting middleware like parsers, loggers and router mounting, and the method-specific functions for endpoints.
