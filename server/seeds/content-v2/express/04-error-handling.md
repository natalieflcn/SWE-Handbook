# Set: Error Handling in Express
Description: Global error middleware, AppError, async errors in Express 4 and 5, 404 handlers, operational vs programming errors, and dev vs production responses.

Q: How does Express handle an error you throw inside a route handler?
A: Express catches errors thrown synchronously in a handler and passes them to the error-handling middleware. If you have none, its built-in default handler responds with a 500 and, outside production, a stack trace. To send an error from async code, call next(err). Express then skips all normal middleware until it reaches an error handler.

Q: What is error-handling middleware and how does Express recognize it?
A: It's a middleware function with four parameters: (err, req, res, next). Express recognizes it by those four parameters, so you must declare all four even if you don't use next. Register it after all routes: app.use((err, req, res, next) => { res.status(err.statusCode || 500).json({ message: err.message }); }).

Q: Why use one global error handler instead of handling errors in each controller?
A: A global handler keeps error formatting in one place, so every error has the same shape and status logic. Controllers stay focused on the happy path and just call next(err) or throw. It's also the one place to log errors and hide details in production.

Q: What's the difference between operational errors and programming errors?
A: Operational errors are expected problems the app should handle: invalid user input, a resource not found, a failed call to another service. Programming errors are bugs, like reading a property of undefined. Send a helpful message for operational errors, and log bugs and send a generic 500 so internals don't leak.

Q: What is an AppError class, and why create one?
A: AppError is a custom subclass of Error for expected errors, carrying a message, a statusCode and an isOperational flag: class AppError extends Error { constructor(message, statusCode) { super(message); this.statusCode = statusCode; this.isOperational = true; } }. The error handler can then tell your deliberate errors from unexpected bugs.

Q: How do you create and send an AppError from a handler?
A: Create it and pass it to next, with a return so the function stops: if (!tour) return next(new AppError('No tour found with that ID', 404)). The global handler then reads statusCode and sends the response. In Express 5, throwing it inside an async handler also works, since the rejection is forwarded automatically.

Q: Why do you need to return after calling next(err)?
A: next() does not stop your function; code after it keeps running. Without a return, the handler goes on to send its normal success response after the error was already forwarded, and Express throws "Cannot set headers after they are sent to the client". Writing return next(err) ends the function at the same time as forwarding the error.

Q: What is catchAsync, and do you still need it?
A: catchAsync is a wrapper that removes try/catch from async handlers in Express 4, where rejected promises weren't forwarded: const catchAsync = fn => (req, res, next) => fn(req, res, next).catch(next). In Express 5 this happens automatically, so you don't need it, but you'll still see it in older code.

Q: Does wrapping a handler in try/catch with res.status(500).json({ message: error.message }) make a good error strategy?
A: It stops the crash, but it repeats the same block in every handler, always answers 500 even for bad input or a missing record, and can leak internal details through error.message. Better to let errors reach a global handler and use AppError for expected cases.

Q: How do you handle requests to routes that don't exist?
A: Add a catch-all middleware after all your routers that creates a 404 error and forwards it: app.use((req, res, next) => next(new AppError(`Can't find ${req.originalUrl} on this server`, 404))). It must come last, because only requests nothing else handled should reach it. Note that app.all('*', ...) from older tutorials throws in Express 5.

Q: How should the global error handler behave differently in development and production?
A: Check process.env.NODE_ENV. In development, send everything useful for debugging, including err.stack. In production, send a safe message only: for operational errors use the error's own message and status, and for bugs log them and send a generic 500. This keeps internals away from users.

Q: What default values should the error handler use?
A: Errors from libraries and bugs don't have your fields, so default them: err.statusCode = err.statusCode || 500 and err.status = err.status || 'error'. That way any error, whether an AppError, a TypeError or a database error, produces a valid response.

Q: How do you turn Mongoose errors into friendly API responses?
A: In the error handler, detect the known error types and turn each into an AppError with a 400. A CastError (invalid id), a duplicate key error (code 11000) and a ValidationError each get a clean message. The user then sees a readable message instead of a raw database error.

Q: What's a gotcha when copying an error object in the handler to convert it?
A: Spreading an error, like const error = { ...err }, copies only its own enumerable properties. Properties like message and name are not copied, so a check like error.name === 'CastError' fails. Check err.name on the original error, or build the AppError directly from err.

Q: How do you read the duplicate value from a MongoDB duplicate key error?
A: Read it from the error's keyValue property, which holds the field and value, for example { email: 'a@b.com' }. Some tutorials pull it out of err.errmsg with a regex, but keyValue is more reliable. Then respond with a 400 such as `Duplicate value for email: a@b.com. Please use another value.`

Q: What should happen if the error handler runs after the response has started?
A: If res.headersSent is true, you can't send a new response, so pass the error on to Express's default handler by calling next(err). Writing if (res.headersSent) return next(err) at the top of a custom handler avoids a second "headers already sent" error.

Q: Which status code should failed authentication errors use?
A: Use 401 Unauthorized when the user isn't authenticated or their token is invalid or expired, and 403 Forbidden when they are logged in but not allowed. With jsonwebtoken, a bad token throws JsonWebTokenError and an old one throws TokenExpiredError. Convert both to an AppError with 401 in the error handler, or the client sees a confusing 500.

Q: What's the difference between the status 'fail' and 'error' in the error response?
A: In the JSend style, 'fail' means the client caused the problem (a 4xx), such as invalid input or a missing resource. 'error' means the server caused it (a 5xx). AppError sets it from the status code, so clients can tell a request they should fix from a server fault they can only retry later.

Q: What's the benefit of centralizing error handling?
A: It gives one consistent response format, removes duplicated try/catch code and keeps control flow separate from error formatting. It also gives you one place to separate operational errors from bugs, to log, and to hide details in production. Adding monitoring (Sentry, or a logger) later means changing one function.
