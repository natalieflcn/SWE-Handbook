# Set: APIs and REST
Description: What an API is, REST principles, resource-based URLs, CRUD routes, statelessness, and designing predictable endpoints.

Q: What is an API, and what is a web API?
A: An API (Application Programming Interface) is a defined way for one piece of software to use another without knowing its internals. A web API is a server that exposes URLs, called endpoints, which clients call over HTTP to read or change data, usually as JSON. It's the link between a front end and the back end.

Q: Why do web APIs usually send JSON?
A: JSON is a lightweight text format that's easy for people to read and that nearly every language can parse. It maps directly onto JavaScript objects and arrays, so browsers handle it with no extra libraries, and it's simpler than XML. The response should have Content-Type: application/json so clients know how to read it.

Q: What does REST mean, and what is a RESTful API?
A: REST (Representational State Transfer) is an architectural style for web APIs, not a protocol. A RESTful API organizes the interface around resources, such as users or orders, each identified by a URL, and uses standard HTTP methods to act on them. Following these conventions makes an API predictable, so a developer can guess how it works.

Q: What principles should a RESTful API follow?
A: Organize the API around resources, like users and orders, with URLs that name things, not actions. Use HTTP methods for the actions and status codes for the results. Be stateless: each request carries everything the server needs, with no session memory between requests.

Q: Why should REST URLs use nouns instead of verbs?
A: The HTTP method already says the action, so the URL should only name the resource. Use POST /orders, not /createOrder, and DELETE /orders/7, not /deleteOrder?id=7. This keeps the API small and consistent, and plural nouns like /users are the convention.

Q: How do CRUD operations map to REST routes?
A: For a users resource: GET /users lists them, GET /users/:id fetches one, POST /users creates one, PUT or PATCH /users/:id updates one, and DELETE /users/:id removes it. Every resource gets the same shape, so once you know one part of the API you can guess the rest.

Q: How do you model relationships between resources in URLs?
A: Nest the child under its parent when it only makes sense in that context: GET /users/12/orders lists one user's orders, and POST /users/12/orders creates an order for them. Keep nesting to about two levels, because deeper URLs get unwieldy. Filters can also be query parameters, like /orders?userId=12.

Q: What's the difference between route parameters and query parameters?
A: Route parameters identify a specific resource and are part of the path, like /users/42. Query parameters follow the ? and refine what you get back, like filtering, sorting or paging: /users?role=admin&page=2. If removing it changes which resource you mean, it belongs in the path.

Q: What does it mean for a REST API to be stateless?
A: The server keeps no client session state between requests. Each request must contain everything needed to handle it, such as a token, so any server instance can answer it. It doesn't mean the server stores no data: resources still live in the database. Statelessness makes scaling easier, because you can add servers without sharing sessions.

Q: How would you design the REST endpoints for a blog?
A: Use posts and comments as resources. GET /posts lists posts, GET /posts/:id gets one, POST /posts creates, PATCH /posts/:id edits and DELETE /posts/:id removes it. Comments nest under posts: GET /posts/:id/comments and POST /posts/:id/comments. Protect the write routes with authentication.

Q: How do you handle large lists in an API, with pagination, filtering and sorting?
A: Don't return the whole collection. Accept query parameters like page and limit, and cap the page size. Allow filtering and sorting the same way, like ?status=open&sort=-createdAt. For big, changing data, cursor pagination is more stable than page numbers.

Q: When would you pick REST, and when would you pick GraphQL?
A: REST is simple, works well with HTTP caching and fits CRUD-style resources, so it's my default. GraphQL has one endpoint and lets the client ask for exactly the fields it needs in one request. That helps when many different clients need different data. The trade-off is more server complexity and harder caching.
