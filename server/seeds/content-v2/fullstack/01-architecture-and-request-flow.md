# Set: Full-Stack Architecture and Request Flow
Description: How the layers of a full-stack app fit together: request flow, layering and MVC, database CRUD, pagination, validation, API contracts, CORS, server state, WebSockets and debugging across layers.

Q: What is full-stack development, and what does each layer do?
A: Full-stack development means building both the frontend and the backend, and taking a feature from the UI through the API to the database. The browser runs the UI, and the server handles business logic, the database and the API. Validation and permissions must be enforced on the server, because the browser can't be trusted.

Q: Walk me through what happens when a user clicks a button in a React app that loads data from an Express API.
A: The click handler sends a fetch request to the Express API. Middleware runs, then the route handler queries the database and returns JSON. The component saves it in state and React re-renders. Gotcha: fetch doesn't reject on a 404 or 500, so check res.ok.

Q: What is MVC, and how do you structure a full-stack app so each layer has one job?
A: MVC splits an app into Model (data and rules), View (what the user sees) and Controller (takes input and connects the two). In React and Express, React is the view, and on the server a route calls a controller, which calls a service that talks to the database. That way you can change or test each layer on its own.

Q: How would you connect a Node API to a database and implement CRUD?
A: Keep the connection string in an environment variable, create one shared connection pool at startup and expose each operation as a route: POST inserts, GET selects, PATCH updates and DELETE deletes. Use placeholders like pool.query('SELECT * FROM tasks WHERE id = $1', [id]) so input can't inject SQL.

Q: How would you implement pagination end to end, from the UI to the database?
A: The client sends page and limit params, like /items?page=2&limit=20. The server validates them and queries one slice with ORDER BY id LIMIT 20 OFFSET 20. It returns the items plus the total, so the UI can draw page buttons.

Q: Where should you validate input in a full-stack app, and how do you report errors?
A: Validate in both places. Client-side validation gives fast feedback, but anyone can bypass it, so the server must validate every request. The server returns a 400 with a message per field, and the client shows those next to the inputs.

Q: How do you keep the frontend and backend in sync as an API changes?
A: Treat the API as a contract: agree on routes, request and response shapes and status codes up front, and write them down, for example as an OpenAPI spec. Share TypeScript types so a breaking change fails at compile time. Prefer adding fields over renaming them, and version the API (/v2) when you must break it.

Q: Why do you get CORS errors between a React dev server and an Express API, and how do you handle them?
A: Browsers block a page from reading responses from another origin, and localhost:5173 and localhost:3000 differ by port. The server has to opt in with CORS headers, in Express with the cors package and a list of allowed origins. In development, a proxy like Vite's server.proxy also avoids it.

Q: What's the difference between client state and server state in a React app?
A: Client state belongs to the UI, like whether a modal is open or what's typed in a form. Server state is a copy of data owned by the backend, which can go stale and needs loading, caching and refetching. Use useState for client state and a library like TanStack Query for server state.

Q: What is a WebSocket, and when would you use it instead of regular HTTP?
A: HTTP is request and response, so the client always starts. A WebSocket keeps one connection open so both sides can send messages at any time. Use it for chat or live notifications, and plain HTTP for normal CRUD.

Q: What are the most common challenges in building full-stack applications?
A: Most problems sit at the boundary between layers. Common ones are keeping the frontend and backend in sync, authentication, CORS and environment config, and differences between local and production. Defining the API contract early and validating on the server helps.

Q: How do you debug an issue that appears somewhere between the frontend and the backend?
A: First isolate which side is wrong. Check the request and response in the browser Network tab, then send the same request with Postman or curl. If it fails there, the bug is in the backend, so read the logs. If it works, the frontend is sending or handling something wrong.
