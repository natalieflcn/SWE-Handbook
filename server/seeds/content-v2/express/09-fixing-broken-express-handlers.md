# Set: Fixing Broken Express Handlers
Description: Scenario questions about buggy Express handlers: wrong status codes, unsafe input, mass assignment, bad JSON, headers already sent and requests that hang.

Q: GET /users/:id returns 200 with null when the user doesn't exist. How do you fix it?
A: Return 404 when the lookup finds nothing, and return early so the success code doesn't run: const user = await User.findById(req.params.id); if (!user) return res.status(404).json({ error: 'User not found' }); res.json(user). A list endpoint with no matches is different: it returns 200 with an empty array.

Q: You're adding POST /tasks. How do you validate the request and return the right creation response?
A: Validate the body, return 400 if it fails, create the record and answer 201 Created. With Zod: const parsed = taskSchema.safeParse(req.body); if (!parsed.success) return res.status(400).json({ error: parsed.error.flatten() }); const task = await Task.create(parsed.data); res.status(201).json(task). Use parsed.data, not req.body, so unknown fields are dropped.

Q: How do you safely parse page and limit for GET /products?page=2&limit=20?
A: Query values are strings the client controls, so convert them, set defaults and clamp them: const page = Math.max(parseInt(req.query.page, 10) || 1, 1); const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 20, 1), 100); const skip = (page - 1) * limit. This keeps NaN, negatives and huge limits away from the database.

Q: A PATCH /users/:id endpoint spreads req.body into the database update. How do you make it safe?
A: That is mass assignment: a client can send role: 'admin' and have it saved. Build the update only from allowed fields: const updates = { name: req.body.name, bio: req.body.bio }; await User.findByIdAndUpdate(req.params.id, updates, { runValidators: true }). Also check that req.user is that user or an admin.

Q: An Express route sometimes throws "Cannot set headers after they are sent". How do you debug and fix it?
A: It means the code tried to send a second response to the same request. Look for a missing return after res.json(), calling next() and also responding, or sending in the try block and again in the catch. Make sure every path responds exactly once, usually with return res.json(...) or return next(err).

Q: One request to an Express app stays pending forever with no response. What do you check?
A: Something never responds and never calls next(). Check for a route or middleware branch that does neither, like an if with no else. In Express 4, also check for an async handler that threw without being caught. Finally, look for an awaited call to a database or API that never finishes, and add timeouts.
