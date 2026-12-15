# Set: Routers, Controllers and Project Structure
Description: How to organize an Express API: express.Router, mounting, controllers, MVC, folder layout and splitting app from server.

Q: What is a controller, and why separate it from the route definitions?
A: A controller is a function, usually in its own file, that handles a request: it reads input from req, calls the model or other logic, and sends the response. Routes then only map a method and path to a controller. This keeps route files readable and lets you test handlers on their own.

Q: What is express.Router, and what problem does it solve?
A: express.Router() creates a mini-app that holds its own routes and middleware. You define routes on it, export it and mount it on the main app. It solves the one huge app.js problem by letting you group routes by resource (users, posts, auth) in separate files.

Q: What does it mean to mount a router?
A: Mounting attaches a router to a path prefix with app.use. For example, app.use('/api/v1/users', userRouter) sends every request starting with /api/v1/users to that router, and the router's own paths are relative to the prefix. So router.get('/:id') inside userRouter answers GET /api/v1/users/:id.

Q: How would you structure a router file for a resource?
A: Create the router, define the collection routes first, then the single-item routes, with the handlers imported from the controller, and export it: router.route('/').get(getAllUsers).post(createUser); router.route('/:id').get(getUser).patch(updateUser).delete(deleteUser). The router file holds no business logic.

Q: Why use one router per resource instead of a single router?
A: One router per resource (users, posts, auth) keeps files small and focused, so people can work on a feature without touching the others. It also lets you attach middleware to a single resource, like router.use(protect) on everything under /users, without affecting the rest of the app.

Q: Can routers be nested inside other routers?
A: Yes. A router can mount another router with router.use, which is how you build nested resources like /tours/:tourId/reviews: tourRouter.use('/:tourId/reviews', reviewRouter). By default the child router can't see the parent's params, so create it with express.Router({ mergeParams: true }) to read req.params.tourId inside it.

Q: What does MVC mean, and which parts does a backend API use?
A: MVC is Model-View-Controller: models handle data and rules, views render the UI, and controllers take requests and coordinate. A JSON API has no server-rendered views, so you mostly use models and controllers, plus routes. The JSON response is effectively the view.

Q: What does a typical Express project folder structure look like?
A: A common layout is src/ with routes/, controllers/, models/, middleware/ and utils/, plus app.js and server.js. Each folder has one job, so a new person knows where to look. The exact names matter less than being consistent.

Q: Why split the code into app.js and server.js?
A: app.js creates and configures the Express app (middleware, routers, error handler) and exports it. server.js imports it and calls listen, and loads environment variables and connects to the database. The split lets tests import the app and send requests with Supertest without opening a port.

Q: Where should business logic live, in the controller or elsewhere?
A: Keep controllers thin: read input, call other code, send the response. Rules about the data belong in the model or a separate service module, so several controllers and tests can reuse them without needing req and res.

Q: How do you write an async controller that uses a database?
A: Declare the handler async and await the database call: exports.getUsers = async (req, res) => { const users = await User.find(); res.json({ status: 'success', data: { users } }); }. In Express 5 a rejected promise reaches the error handler automatically. In Express 4 you use try/catch and call next(err).

Q: How do you handle a controller looking up a document that doesn't exist?
A: Check the result and respond with 404 instead of continuing with null: const user = await User.findById(req.params.id); if (!user) return next(new AppError('No user found with that ID', 404)). The return stops the success code from running.
