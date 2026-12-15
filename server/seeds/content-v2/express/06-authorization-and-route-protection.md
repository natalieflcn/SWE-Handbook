# Set: Authorization and Route Protection
Description: Protecting routes with middleware, restricting by role, checking ownership, and the Express 401 vs 403 split.

Q: What's the difference between authentication and authorization, and how do they map to Express middleware?
A: Authentication is proving who the user is; authorization is deciding what they may do. In Express these are usually two middleware: protect (verifies the token and sets req.user) and restrictTo (checks the role). They run in that order. Failing authentication gives 401, failing authorization gives 403.

Q: How would you implement role-based access with a restrictTo middleware?
A: Store a role on the user, then write a function that takes the allowed roles and returns middleware: const restrictTo = (...roles) => (req, res, next) => { if (!roles.includes(req.user.role)) return next(new AppError('No permission', 403)); next(); }. Use it after protect: router.delete('/:id', protect, restrictTo('admin'), deleteTour).

Q: Why does restrictTo need to be a wrapper function?
A: Express calls middleware with exactly (req, res, next), so there's no way to pass a list of roles in. The wrapper function receives the roles, then returns the real middleware, which keeps them available through a closure. It is the same pattern used for configurable middleware like express-rate-limit or a validation middleware that takes a schema.

Q: How do you protect a whole group of routes at once?
A: Use router.use(protect). Middleware runs in order, so every route defined after that line requires a logged-in user, while routes above it stay public. Put login and signup first, then router.use(protect), then the rest.

Q: How would you decide which routes of a resource should be public?
A: Think about who needs each operation. Reading a public catalog is often open to everyone. Creating, updating and deleting need protect plus a role or ownership check. Personal data, like a user's own orders, needs protect and a check that the data belongs to them.

Q: Why are role checks not enough for user-owned resources?
A: A role says what kind of user someone is, not which records are theirs. If any logged-in user can PATCH /reviews/:id, user A can edit user B's review. Also compare the document's owner id with req.user.id and return 403 unless they match or the user is an admin. Skipping this is a broken access control bug.

Q: How would you express "users can post reviews, but admins and the author can edit or delete them"?
A: Combine middleware per route. For creation: protect, restrictTo('user'), then the create handler. For update and delete: protect, an ownership check that allows the author or an admin, then the handler. Put the rule next to the route so it's visible, and keep the check in a reusable middleware, rather than repeating it in each controller.

Q: Why must the role come from the server and not the client?
A: Anything in req.body, params or headers can be forged by the client. A role should be read from the database record or from a signed token created by your server, never from a request field. This is also why signup and profile-update handlers must filter fields: otherwise a user could send role: 'admin' and promote themselves.

Q: How do you stop a user from updating restricted fields in a "update me" route?
A: Pick only the allowed fields from req.body before updating: const filtered = pick(req.body, ['name', 'email']); await User.findByIdAndUpdate(req.user.id, filtered, { new: true, runValidators: true }). Using req.user.id means they can only edit themselves, and picking fields means they can't change their role.

Q: Where do you put the authorization rule: in the route file or inside the controller?
A: Put rules that depend only on the role in the route file as middleware, so access rules sit next to the path. Put checks that need the data, like ownership, in a middleware that loads the record or in the controller. Either way, deny by default.

Q: How do you make sure a newly added route isn't accidentally left public?
A: Apply protection at the router level so a new route inherits it: put router.use(protect) near the top of the router and list the public routes above it deliberately. This is safer than adding protect to each route by hand, where one is easy to forget. Tests that call each route without a token and expect 401 also catch mistakes.

Q: What happens to the req.user object after protect runs, and why is it useful?
A: protect attaches the loaded user to req.user, so later middleware and handlers can read the current user's id and role without another lookup. Example: Review.create({ ...fields, user: req.user.id }) takes the author from the token, not the body, so nobody can post as someone else.
