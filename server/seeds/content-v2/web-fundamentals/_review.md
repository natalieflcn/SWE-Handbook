# web-fundamentals: before and after

89 answers changed, 5 left as they were (not listed).

## How the Web Works (01-how-the-web-works.md)

**What are the parts of a URL?**

- Before: Take https://shop.example.com:443/products/42?sort=price#reviews. https is the scheme (protocol), shop.example.com is the host, 443 is the port (usually left out because it's the default for the scheme), /products/42 is the path, sort=price is the query string and reviews is the fragment. The fragment is handled by the browser and is never sent to the server.
- After: Take https://shop.example.com/products/42?sort=price#reviews. https is the scheme (protocol), shop.example.com is the host, /products/42 is the path, sort=price is the query string and reviews is the fragment. A port can follow the host, but it's usually left out because the scheme has a default.

**What happens when you type a URL into the browser and press Enter?**

- Before: The browser looks up the domain's IP address through DNS, checking its caches first. It opens a TCP connection to that server and, for HTTPS, performs a TLS handshake to encrypt it. It sends an HTTP request, and the server processes it and responds with HTML. The browser parses the HTML, requests the CSS, JavaScript and images it references, builds the DOM and CSSOM, then lays out and paints the page.
- After: The browser finds the server's IP address through DNS. It opens a connection to that server (with a TLS handshake for HTTPS) and sends an HTTP request. The server responds with HTML, and the browser parses it, requests the CSS, JavaScript and images it references, then builds the page and paints it on screen.

**What is DNS, and how does a lookup work?**

- Before: DNS (Domain Name System) is a distributed system that turns a domain name like example.com into the IP address of the server. The browser checks its own cache, then the operating system's, then asks a resolver. By default that resolver belongs to your ISP, but it can be a public one like 1.1.1.1 or 8.8.8.8. If the resolver doesn't have the answer cached, it asks the root, top-level-domain and authoritative name servers in turn. Results are cached for a time set by the record's TTL.
- After: DNS (Domain Name System) turns a domain name like example.com into the IP address of the server. The browser checks its own cache first, then the operating system's, then asks a DNS resolver, which looks the answer up through other DNS servers if it doesn't know it. Results are cached so repeat visits are fast.

**What do TCP and IP do?**

- Before: They're the core protocols of the internet. IP (Internet Protocol) handles addressing and routing: it sends packets of data across networks to the right destination address. TCP (Transmission Control Protocol) sits on top and makes delivery reliable: it splits data into numbered packets, resends any that are lost and reassembles them in order at the other end. HTTP/1.1 and HTTP/2 run on top of TCP; HTTP/3 uses QUIC over UDP instead.
- After: They're the core protocols of the internet. IP (Internet Protocol) handles addressing and routing, so data packets reach the right destination. TCP (Transmission Control Protocol) sits on top and makes delivery reliable: it numbers the packets, resends any that get lost and puts them back in order. HTTP normally runs on top of TCP.

**When would you use UDP instead of TCP?**

- Before: Use UDP when speed matters more than perfect delivery. UDP sends packets without a connection, without retransmission and without ordering, so it has less delay. Video calls, live streaming, online games and DNS queries use it, because a late packet is worthless and a dropped one is better skipped than waited for. TCP suits things that must arrive complete and in order, like web pages and file downloads.
- After: Use UDP when speed matters more than perfect delivery. It sends packets without a connection, retransmission or ordering, so there's less delay. Video calls, live streaming and online games use it, because a late packet is useless. TCP suits things that must arrive complete, like web pages and downloads.

**What's the difference between HTTP and HTTPS?**

- Before: HTTPS is HTTP sent over a TLS-encrypted connection. TLS gives you three things: encryption, so no one on the network can read the traffic; integrity, so it can't be changed in transit; and authentication, because the server's certificate, signed by a trusted certificate authority, proves you're talking to the real domain. Without it, anyone on the path, like public Wi-Fi, can read or alter requests, including passwords and cookies. SSL is the old name for the predecessor of TLS.
- After: HTTPS is HTTP sent over a TLS-encrypted connection. It gives you encryption, so no one on the network can read the traffic, and integrity, so it can't be changed in transit. The server's certificate also proves you're talking to the real domain. Without it, anyone on the path, like public Wi-Fi, could read passwords and cookies.

**Why does loading one page take many requests, and can they run in parallel?**

- Before: The first response is only the HTML, and every CSS file, script, image and font it references needs its own request. They can run in parallel. With HTTP/1.1 browsers open about six connections per host, so extra requests wait in a queue. HTTP/2 multiplexes many requests over one connection, so that limit mostly disappears. Fewer and smaller files, caching and a CDN still make pages load faster.
- After: The first response is only the HTML, and every CSS file, script, image and font it references needs its own request. They can run in parallel, but browsers limit how many connections they open per server, so some requests wait. HTTP/2 lets many requests share one connection. Fewer and smaller files, caching and a CDN make pages load faster.

**What's the difference between front-end and back-end development?**

- Before: The front end is everything that runs in the browser: the HTML, CSS and JavaScript that make up the interface users see and interact with. The back end is everything on the server: handling requests, business logic, authentication, talking to databases, sending emails, processing payments and returning responses. The back end decides what goes in the response headers and body, and the front end consumes it.
- After: The front end is everything that runs in the browser: the HTML, CSS and JavaScript that make up the interface users see and interact with. The back end is everything on the server: handling requests, business logic, authentication, talking to databases and returning responses. The front end consumes what the back end sends.

**What's the difference between a static and a dynamic website?**

- Before: A static site is a set of pre-built files (HTML, CSS, JS, images) that the server returns exactly as stored, so every visitor gets the same page. A dynamic site runs server-side code on each request, often with a database, so the response can depend on the user, the data or the request. Static suits blogs and documentation, because it's fast, cheap and easy to host. Dynamic is needed for logins, carts and personalized content.
- After: A static site is a set of pre-built files that the server returns exactly as stored, so every visitor gets the same page. A dynamic site runs server-side code on each request, often with a database, so the response can depend on the user. Static suits blogs and docs. Dynamic is needed for logins and carts.

**What's the difference between a server-rendered site and an API-powered site?**

- Before: With server-side rendering, the server builds a complete HTML page for each request, using templates and database data, and the browser just displays it. In an API-powered site, the server returns raw data, usually JSON, and JavaScript in the browser fetches it and builds the page. Server rendering gives faster first paint and easier SEO. The API approach gives a more app-like feel after the first load. Many frameworks mix both.
- After: With server-side rendering, the server builds a complete HTML page for each request and the browser just displays it. In an API-powered site, the server returns raw data, usually JSON, and JavaScript in the browser builds the page. Server rendering gives a faster first load and easier SEO. The API approach feels more app-like.

**What is a CDN, and why do sites use one?**

- Before: A CDN (Content Delivery Network) is a network of servers around the world that cache copies of your static files, like images, CSS and JavaScript. A user is served from a nearby location, so the response is faster and the origin server gets less load. A CDN can also absorb traffic spikes and some DoS attacks. Cache headers control how long copies stay valid.
- After: A CDN (Content Delivery Network) is a network of servers around the world that cache copies of your static files, like images, CSS and JavaScript. Users are served from a nearby location, so pages load faster and the origin server gets less load. It can also help absorb traffic spikes.

**What can you see in the browser's Network tab?**

- Before: Every request the page makes, with its URL, method, status code, size and timing. Selecting one shows the request and response headers, cookies, the payload you sent, and the response body. It also shows load order and a waterfall of timings. I use it to check that a request went to the right URL, what the server returned and why a call failed, and to tell a CORS problem from a server error.
- After: Every request the page makes, with its URL, method, status code, size and timing. Selecting one shows the request and response headers, the payload you sent and the response body. I use it to check that a request went to the right URL, what the server returned and why a call failed.

**What are Core Web Vitals, and why should frontend developers care about them?**

- Before: They're Google's user experience metrics, and they affect search ranking and user satisfaction. LCP (Largest Contentful Paint) measures loading speed, INP (Interaction to Next Paint) measures responsiveness to input, and CLS (Cumulative Layout Shift) measures visual stability. Measure them with Lighthouse for lab data and real-user monitoring for field data. Common fixes are smaller images with set width and height, less JavaScript and avoiding late-loading content that shifts the layout.
- After: They're Google's metrics for user experience, and they affect search ranking. LCP measures how fast the main content loads, INP measures how quickly the page responds to input, and CLS measures how much the layout jumps around. Smaller images and less JavaScript help.

## HTTP in Depth (02-http-in-depth.md)

**What is HTTP, and why is it called stateless?**

- Before: HTTP (HyperText Transfer Protocol) is the set of rules clients and servers use to exchange request and response messages. It's stateless because each request is handled on its own: the protocol keeps nothing about earlier requests. Anything that needs memory across requests, like a login, has to be added on top, with cookies, sessions or tokens sent along with each request.
- After: HTTP (HyperText Transfer Protocol) is the set of rules clients and servers use to exchange requests and responses. It's stateless because each request is handled on its own, and the server remembers nothing about earlier ones. Anything that needs memory, like a login, is added on top with cookies, sessions or tokens.

**What are the parts of an HTTP request?**

- Before: A request has a start line, headers and an optional body. The start line holds the method, the path (with the query string) and the HTTP version, like GET /users/42 HTTP/1.1. Headers are key-value pairs with metadata, like Host, Accept, Content-Type, Cookie and Authorization. The body carries data, such as JSON for a POST, and GET requests normally don't have one.
- After: A request has a start line, headers and an optional body. The start line holds the method, the path and the HTTP version, like GET /users/42 HTTP/1.1. Headers are key-value pairs with metadata, like Content-Type and Authorization. The body carries data, such as JSON for a POST.

**What are the parts of an HTTP response?**

- Before: A response has a status line, headers and an optional body. The status line holds the HTTP version, a status code and a short message, like HTTP/1.1 404 Not Found. Headers carry metadata such as Content-Type, Content-Length, Set-Cookie and Cache-Control. The body holds the content: HTML, JSON, an image and so on. The back-end code decides the status, headers and body.
- After: A response has a status line, headers and an optional body. The status line holds the HTTP version and a status code with a short message, like HTTP/1.1 404 Not Found. Headers carry metadata such as Content-Type and Set-Cookie. The body holds the content: HTML, JSON, an image and so on.

**What are the main HTTP methods?**

- Before: GET reads data, POST creates a resource or triggers an action, PUT replaces a resource, PATCH changes part of a resource and DELETE removes it. These map onto create, read, update and delete (CRUD). People count them as four or five depending on whether PUT and PATCH are grouped together. Two others come up often: HEAD returns only the headers of a GET, and OPTIONS asks what a server allows, as in CORS preflights.
- After: GET reads data, POST creates a resource or triggers an action, PUT replaces a resource, PATCH changes part of a resource and DELETE removes it. They map onto create, read, update and delete (CRUD). Two others come up often: HEAD returns only the headers of a GET, and OPTIONS asks what a server allows, as in CORS preflights.

**What's the difference between PUT and PATCH?**

- Before: PUT replaces the whole resource with the body you send, and fields you leave out are removed or reset. PATCH applies a partial update and changes only the fields you send. Neither is better; they have different meanings. PATCH is the usual choice for editing a few fields. PUT is idempotent: sending it twice gives the same result. PATCH may or may not be, depending on the operation (setting a name is, incrementing a counter isn't).
- After: PUT replaces the whole resource with the body you send, so fields you leave out are removed or reset. PATCH changes only the fields you send, so it's the usual choice for editing a few fields. PUT is idempotent: sending it twice gives the same result as sending it once.

**What do safe and idempotent mean for HTTP methods?**

- Before: A safe method doesn't change server state: GET, HEAD and OPTIONS. An idempotent method has the same effect on the server whether you send it once or many times: GET, HEAD, OPTIONS, PUT and DELETE. POST isn't idempotent, so a retry can create a duplicate. This matters because clients, proxies and crawlers retry and prefetch freely. That's why a link that deletes data through GET is dangerous. Idempotent means same effect, not the same response: a second DELETE may return 404.
- After: A safe method doesn't change anything on the server, like GET. An idempotent method has the same effect whether you send it once or many times, like GET, PUT and DELETE. POST isn't idempotent, so a retry can create a duplicate. That's also why a link that deletes data through GET is dangerous: browsers and crawlers can send GETs freely.

**What do the status code ranges mean?**

- Before: The first digit gives the class. 1xx is informational, 2xx is success, 3xx is redirection, 4xx is a client error (the request was wrong) and 5xx is a server error (the request was fine, but the server failed). The class tells the client whether to change the request or retry later. Using the right class matters, because clients, monitoring tools and caches all react to it.
- After: The first digit gives the class. 1xx is informational, 2xx is success, 3xx is redirection, 4xx is a client error (the request was wrong) and 5xx is a server error (the request was fine, but the server failed). Clients and monitoring tools react to the class, so use the right one.

**When do you use 200, 201 and 204?**

- Before: 200 OK means the request succeeded and the response usually has a body. 201 Created means a new resource was created, typically after a POST, and it's good practice to return the new resource and a Location header with its URL. 204 No Content means success with no body at all, which suits a DELETE or an update where there's nothing to send back. A 204 must not include a body, so you send nothing, not null.
- After: 200 OK means the request succeeded and the response usually has a body. 201 Created means a new resource was created, typically after a POST, and it's good practice to return the new resource. 204 No Content means success with no body at all, which suits a DELETE.

**What's the difference between the redirect codes 301, 302 and 304?**

- Before: 301 Moved Permanently tells clients and search engines the URL has changed for good, so they update their links and cache the redirect. 302 Found is a temporary redirect, and the original URL stays the right one. 304 Not Modified isn't a redirect: it's the answer to a conditional request, meaning your cached copy is still valid, so the server sends no body. 307 and 308 are like 302 and 301 but guarantee the method isn't changed from POST to GET.
- After: 301 Moved Permanently tells clients and search engines the URL has changed for good. 302 Found is a temporary redirect, and the original URL stays the right one. 304 Not Modified isn't really a redirect: it means your cached copy is still valid, so the server sends no body.

**When do you return 400, 404, 409 and 422?**

- Before: 400 Bad Request means the request is malformed or invalid, like broken JSON or a missing required field. 404 Not Found means the resource doesn't exist at that URL. 409 Conflict means the request clashes with the current state, like creating a user with an email that already exists. 422 Unprocessable Content means the syntax was fine but the data fails validation. Teams often use 400 for all validation errors, so what matters is being consistent.
- After: 400 Bad Request means the request is malformed or invalid, like broken JSON or a missing field. 404 Not Found means the resource doesn't exist. 409 Conflict means the request clashes with the current state, like signing up with an email that already exists. 422 means the format was fine but the data failed validation.

**What do 429, 500, 502 and 503 mean?**

- Before: 429 Too Many Requests means the client hit a rate limit, and a Retry-After header can say when to try again. 500 Internal Server Error means an unhandled failure in the server's own code. 502 Bad Gateway means a gateway or proxy got an invalid response from the upstream server. 503 Service Unavailable means the server is overloaded or down for maintenance, and it can be retried later. 504 Gateway Timeout means the upstream server took too long.
- After: 429 Too Many Requests means the client hit a rate limit. 500 Internal Server Error means something went wrong in the server's own code. 502 Bad Gateway means a proxy or gateway got a bad response from the server behind it. 503 Service Unavailable means the server is overloaded or down for maintenance, so try again later.

**Which status codes would a REST API return for a create, update, delete and not-found case?**

- Before: Creating with POST returns 201 with the new resource. A successful update returns 200 with the updated resource, or 204 with no body. A successful delete returns 204. A resource that doesn't exist returns 404, invalid input returns 400 or 422, a missing or invalid login returns 401, a logged-in user without permission gets 403, and an unexpected failure returns 500. Choosing codes that clients can act on is part of a good API design.
- After: Creating returns 201 with the new resource. A successful update returns 200 with the updated resource. A successful delete returns 204. A missing resource returns 404 and invalid input returns 400. A missing login returns 401, no permission returns 403 and an unexpected failure returns 500.

**What are HTTP headers, and which ones come up most often?**

- Before: Headers are key-value pairs sent with a request or response that describe the message and control behavior. Common ones are Content-Type (format of the body), Accept (formats the client wants), Authorization (credentials), Cookie and Set-Cookie, Cache-Control, Location (for redirects), Origin and the Access-Control-* family for CORS. Header names are case-insensitive. Servers can also add custom headers, traditionally prefixed X-, though that's no longer recommended.
- After: Headers are key-value pairs sent with a request or response that describe the message and control behavior. Common ones are Content-Type (format of the body), Accept (formats the client wants), Authorization (credentials), Cookie and Set-Cookie, Cache-Control, Location (for redirects), and the Access-Control-* family for CORS.

**What's the difference between the Content-Type and Accept headers?**

- Before: Content-Type says what format the body of this message is in. A client sending JSON sets Content-Type: application/json so the server knows how to parse it, and the server sets it on responses so the browser knows how to treat the body. Accept is sent by the client and lists the formats it can handle in the response. This is called content negotiation. If the server can't satisfy Accept, it can return 406 Not Acceptable.
- After: Content-Type says what format the body of this message is in. A client sending JSON sets Content-Type: application/json so the server knows how to parse it, and the server sets it on responses too. Accept is sent by the client and lists the formats it wants back.

**How do Cache-Control and ETag work together?**

- Before: Cache-Control tells browsers and proxies how long they may reuse a response, for example max-age=3600 for one hour, no-cache to revalidate before reuse or no-store to never save it. ETag is an identifier for the current version of a resource. After the cached copy expires, the browser sends it back in If-None-Match, and if nothing changed the server replies 304 Not Modified with no body. This saves bandwidth while keeping content correct.
- After: Cache-Control tells the browser how long it may reuse a response, for example max-age=3600 for one hour. ETag identifies the current version of a resource. Once the cached copy expires, the browser asks if it changed, and if not the server replies 304 Not Modified with no body, which saves bandwidth.

**What's the difference between HTTP/1.1, HTTP/2 and HTTP/3?**

- Before: HTTP/1.1 is text-based, and each connection handles one request at a time, so browsers open several connections and requests can block each other. HTTP/2 is binary and multiplexes many requests over a single TCP connection, and compresses headers. HTTP/3 keeps those features but runs over QUIC on UDP, which avoids TCP-level blocking when a packet is lost and sets up connections faster. The methods, status codes and headers work the same in all of them.
- After: HTTP/1.1 handles one request at a time per connection, so browsers open several. HTTP/2 sends many requests over one connection at once (multiplexing). HTTP/3 does the same over QUIC, which is faster to set up. Methods, status codes and headers work the same in all of them.

## APIs and REST (03-apis-and-rest.md)

**What is an API, and what is a web API?**

- Before: An API (Application Programming Interface) is a defined way for one piece of software to use another without knowing its internals. In web development it usually means a web API: a server that exposes URLs, called endpoints, which clients call over HTTP to read or change data, usually as JSON. It's the link between an app on the server and its clients. The browser's built-in features, like the DOM and fetch, are also called Web APIs.
- After: An API (Application Programming Interface) is a defined way for one piece of software to use another without knowing its internals. A web API is a server that exposes URLs, called endpoints, which clients call over HTTP to read or change data, usually as JSON. It's the link between a front end and the back end.

**Why do web APIs usually send JSON?**

- Before: JSON is a lightweight text format that's easy for people to read and that nearly every language can parse. It maps directly onto JavaScript objects and arrays, so browsers handle it with no extra libraries. It's also smaller and simpler than XML. The response should have Content-Type: application/json so clients know how to read it. JSON can't carry functions, dates (they become strings) or binary data directly.
- After: JSON is a lightweight text format that's easy for people to read and that nearly every language can parse. It maps directly onto JavaScript objects and arrays, so browsers handle it with no extra libraries, and it's simpler than XML. The response should have Content-Type: application/json so clients know how to read it.

**What does REST mean, and what is a RESTful API?**

- Before: REST (Representational State Transfer) is an architectural style for web APIs, not a protocol. A RESTful API organizes the interface around resources, such as users or orders, each identified by a URL, and uses standard HTTP methods to act on them. Responses are representations of those resources, usually JSON. Following the conventions makes an API predictable, so a developer can guess how it works. In practice, most APIs called RESTful follow only some of the full set of constraints.
- After: REST (Representational State Transfer) is an architectural style for web APIs, not a protocol. A RESTful API organizes the interface around resources, such as users or orders, each identified by a URL, and uses standard HTTP methods to act on them. Following these conventions makes an API predictable, so a developer can guess how it works.

**What principles should a RESTful API follow?**

- Before: Split the API into logical resources, such as users, products and orders. Expose structured, resource-based URLs that name things, not actions. Use HTTP methods for the actions (GET, POST, PUT or PATCH, DELETE). Send data in a standard format, usually JSON. Be stateless: each request must carry everything the server needs, with no session memory kept between requests. Use status codes to describe the results. Formally REST also requires a uniform interface, cacheability and a client-server split.
- After: Organize the API around resources, like users and orders, with URLs that name things, not actions. Use HTTP methods for the actions and status codes for the results. Be stateless: each request carries everything the server needs, with no session memory between requests.

**Why should REST URLs use nouns instead of verbs?**

- Before: The HTTP method already says the action, so the URL should only name the resource. Use POST /orders, not /createOrder, and DELETE /orders/7, not /deleteOrder?id=7. This keeps the API small and consistent: one URL per resource, and the same few methods work on all of them. Use plural nouns, like /users. Verbs are only acceptable for actions that don't fit CRUD, like POST /orders/7/cancel.
- After: The HTTP method already says the action, so the URL should only name the resource. Use POST /orders, not /createOrder, and DELETE /orders/7, not /deleteOrder?id=7. This keeps the API small and consistent, and plural nouns like /users are the convention.

**How do CRUD operations map to REST routes?**

- Before: For a users resource: GET /users lists them, GET /users/:id fetches one, POST /users creates one, PUT or PATCH /users/:id updates one, and DELETE /users/:id removes it. The collection URL is plural, and :id is a route parameter that identifies a single item. Every resource gets the same shape, so once you know one part of the API you can guess the rest.
- After: For a users resource: GET /users lists them, GET /users/:id fetches one, POST /users creates one, PUT or PATCH /users/:id updates one, and DELETE /users/:id removes it. Every resource gets the same shape, so once you know one part of the API you can guess the rest.

**How do you model relationships between resources in URLs?**

- Before: Nest the child under its parent when it only makes sense in that context: GET /users/12/orders lists one user's orders, and POST /users/12/orders creates an order for them. Keep nesting to about two levels, because deeper URLs get unwieldy. If an item has its own identity, expose it at the top level too, like GET /orders/55. Filters can also be query parameters, like /orders?userId=12.
- After: Nest the child under its parent when it only makes sense in that context: GET /users/12/orders lists one user's orders, and POST /users/12/orders creates an order for them. Keep nesting to about two levels, because deeper URLs get unwieldy. Filters can also be query parameters, like /orders?userId=12.

**What's the difference between route parameters and query parameters?**

- Before: Route (path) parameters identify a specific resource and are part of the path, like /users/42. Query parameters follow the ? and refine what you get back: filtering, sorting, searching or paging, like /users?role=admin&sort=name&page=2. Rule of thumb: if removing it changes which resource you mean, it belongs in the path. If it only changes how a collection is shown, it belongs in the query string.
- After: Route parameters identify a specific resource and are part of the path, like /users/42. Query parameters follow the ? and refine what you get back, like filtering, sorting or paging: /users?role=admin&page=2. If removing it changes which resource you mean, it belongs in the path.

**What does it mean for a REST API to be stateless?**

- Before: The server keeps no client session state between requests. Each request must contain everything needed to handle it, such as credentials or a token, so any server instance can answer it. It doesn't mean the server stores no data: resources still live in the database, and the server still holds the state of the resources. Statelessness makes scaling easier, because you can add servers behind a load balancer without sharing sessions.
- After: The server keeps no client session state between requests. Each request must contain everything needed to handle it, such as a token, so any server instance can answer it. It doesn't mean the server stores no data: resources still live in the database. Statelessness makes scaling easier, because you can add servers without sharing sessions.

**How would you design the REST endpoints for a blog?**

- Before: Use posts and comments as resources. GET /posts lists posts, with query parameters for page, sort and tag. GET /posts/:id gets one, POST /posts creates, PATCH /posts/:id edits and DELETE /posts/:id removes it. Comments nest under posts: GET /posts/:id/comments and POST /posts/:id/comments. Return JSON, use 201 for creates, 204 for deletes, 404 for unknown ids and 400 or 422 for invalid input, and protect write routes with authentication.
- After: Use posts and comments as resources. GET /posts lists posts, GET /posts/:id gets one, POST /posts creates, PATCH /posts/:id edits and DELETE /posts/:id removes it. Comments nest under posts: GET /posts/:id/comments and POST /posts/:id/comments. Protect the write routes with authentication.

**How do you handle large lists in an API, with pagination, filtering and sorting?**

- Before: Don't return the whole collection. Accept query parameters like page and limit (offset pagination) or a cursor, and cap the maximum page size. Include metadata such as the total count or a next cursor. Offset pagination is simple but gets slow and inconsistent on big, changing data, because items shift between pages. Cursor pagination is faster and more stable. Allow filtering and sorting through query parameters too, like ?status=open&sort=-createdAt.
- After: Don't return the whole collection. Accept query parameters like page and limit, and cap the page size. Allow filtering and sorting the same way, like ?status=open&sort=-createdAt. For big, changing data, cursor pagination is more stable than page numbers.

**When would you pick REST, and when would you pick GraphQL?**

- Before: REST is simple, uses HTTP caching well and fits CRUD-style resources, so it's my default. GraphQL has one endpoint and lets the client request exactly the fields it needs, in one request. That helps when many different clients need different data shapes, or when REST would need many round trips or over-fetch. The trade-offs are more server complexity, harder HTTP caching and the need to guard against expensive queries.
- After: REST is simple, works well with HTTP caching and fits CRUD-style resources, so it's my default. GraphQL has one endpoint and lets the client ask for exactly the fields it needs in one request. That helps when many different clients need different data. The trade-off is more server complexity and harder caching.

## Authentication and Authorization (04-authentication.md)

**What's the difference between authentication and authorization?**

- Before: Authentication proves who you are, for example by logging in with a password. Authorization decides what you're allowed to do once the server knows who you are, for example whether you can delete another user's post. Authentication happens first. A typical API checks the user's identity once per request, then checks their role or ownership of the resource for the specific action.
- After: Authentication proves who you are, for example by logging in with a password. Authorization decides what you're allowed to do once the server knows who you are, for example whether you can delete another user's post. Authentication comes first.

**Why should you never store passwords in plain text?**

- Before: If the database leaks, through a breach, a backup or a bug, every user's password is exposed immediately. Because many people reuse passwords, the damage spreads to their accounts on other sites. Insiders could also read them. Instead, store a salted hash made with a slow algorithm, so the original can't be recovered and stolen hashes are expensive to crack.
- After: If the database leaks, every user's password is exposed immediately. Because many people reuse passwords, the damage spreads to their accounts on other sites. Instead, store a salted hash made with a slow algorithm, so the original can't be recovered and stolen hashes are expensive to crack.

**What's the difference between hashing and encryption?**

- Before: Encryption is two-way: with the key you can turn the ciphertext back into the original. Hashing is one-way: the output can't be reversed, and the same input always gives the same output. Use hashing for passwords, because the server never needs the original, only to check whether a new input matches. Use encryption when you need to read the data back later, like stored API credentials.
- After: Encryption is two-way: with the key you can turn the ciphertext back into the original. Hashing is one-way: the output can't be reversed, and the same input always gives the same output. Use hashing for passwords, because the server only needs to check whether a new input matches. Use encryption when you need to read the data back later.

**What is salting, and why is it needed?**

- Before: A salt is a random value added to each password before hashing, and it's stored next to the hash. It makes two users with the same password produce different hashes. That defeats precomputed rainbow tables and stops an attacker from cracking many accounts at once. The salt isn't secret. It just has to be unique per password. bcrypt generates and stores the salt inside its output automatically.
- After: A salt is a random value added to each password before hashing, and it's stored next to the hash. It makes two users with the same password produce different hashes, which defeats precomputed rainbow tables and stops an attacker from cracking many accounts at once. The salt isn't secret, and bcrypt generates and stores it for you.

**Why use bcrypt instead of a fast hash like SHA-256 for passwords?**

- Before: Fast hashes are designed for speed, so an attacker with a GPU can try billions of guesses per second. bcrypt is deliberately slow and has a cost factor that sets how much work each hash takes. The work doubles with each increase, so you can raise it as hardware gets faster. Argon2id and scrypt are modern alternatives, and they're also memory-hard. bcrypt remains common and acceptable.
- After: Fast hashes are designed for speed, so an attacker with a GPU can try billions of guesses per second. bcrypt is deliberately slow and has a cost factor that sets how much work each hash takes, so you can raise it as hardware gets faster. Argon2 is a modern alternative.

**What is the bcrypt cost factor, and what value would you use?**

- Before: The cost factor, also called salt rounds, sets how many iterations bcrypt does: 2 to the power of the cost. Each +1 doubles the time. A cost of 12 is a common default today. It takes a few hundred milliseconds per hash on typical hardware, which is unnoticeable for a login and painful for someone guessing at scale. Pick the highest value your login latency can tolerate, and test it on your own servers. Note that bcrypt only reads the first 72 bytes of the input.
- After: The cost factor, also called salt rounds, sets how much work bcrypt does, and each +1 doubles the time. A cost of 12 is a common default. It takes a fraction of a second per hash, which is unnoticeable for a login and painful for someone guessing at scale. Pick the highest value your login speed can tolerate.

**How do you verify a password at login if it's hashed?**

- Before: You can't decrypt the stored hash, so you hash the submitted password again and compare. With bcrypt you call its compare function with the plain password and the stored hash. It reads the salt and cost from the stored hash, hashes the input the same way and compares the results in constant time. Return the same generic error for a wrong email or a wrong password, so attackers can't tell which accounts exist.
- After: You can't decrypt the stored hash, so you hash the submitted password again and compare. With bcrypt you call its compare function with the plain password and the stored hash, and it handles the salt for you. Return the same generic error for a wrong email or a wrong password, so attackers can't tell which accounts exist.

**What's the difference between session-based and token-based (JWT) authentication?**

- Before: With sessions, the server stores session data and gives the client a random session ID, usually in a cookie. Each request looks the ID up, so the server can end a session at any time, but it needs shared storage, like a database or Redis, when you run several servers. With JWTs, the server signs a token containing the user's identity and doesn't store it, so it scales easily and works across services. The cost is that revoking a token before it expires is hard.
- After: With sessions, the server stores the login data and gives the client a session ID, usually in a cookie. With JWTs, the server gives the client a signed token and stores nothing, so it scales easily. The catch is that a JWT is hard to revoke before it expires, while a session can be deleted at any time.

**Why is JWT authentication called stateless, and what's the catch?**

- Before: The server doesn't keep a record of who's logged in. Everything it needs is in the signed token, so it only needs to verify the signature and check the expiry. That means no session lookup and easy horizontal scaling. The catch is that the server can't easily invalidate a token that's already issued, so a stolen token works until it expires. Fixing that means adding some server state, like a denylist, which reduces the statelessness.
- After: The server doesn't keep a record of who's logged in. Everything it needs is in the signed token, so it only has to verify the signature and check the expiry. The catch is that the server can't easily invalidate a token that's already issued, so a stolen token works until it expires.

**What are the three parts of a JWT?**

- Before: A JWT (JSON Web Token) has a header, a payload and a signature, each Base64URL-encoded and joined by dots. The header names the signing algorithm, like HS256, and the token type. The payload holds claims, such as the user ID in sub, plus iat (issued at) and exp (expiry). The signature is computed from the header, the payload and a secret (or a private key), and proves the token wasn't changed.
- After: A JWT (JSON Web Token) has a header, a payload and a signature, joined by dots. The header names the signing algorithm. The payload holds claims, such as the user ID and an expiry time. The signature is computed from the header, the payload and a secret, and proves the token wasn't changed.

**Is a JWT encrypted? What should go in the payload?**

- Before: No. A standard signed JWT is only encoded, and anyone who has the token can decode the header and payload and read them. The signature protects integrity, not secrecy. So put in only what you're happy for the client to see: usually the user ID and maybe a role, plus expiry. Never include passwords, personal data or secrets. If the content has to be hidden, you need an encrypted token (JWE) or a server-side session.
- After: No. A standard JWT is only signed, and anyone who has the token can decode and read the payload. The signature protects against tampering, not against reading. So put in only what you're happy for the client to see, usually the user ID, maybe a role, plus expiry. Never include passwords or secrets.

**How does JWT signing stop a client from tampering with a token?**

- Before: The signature is a keyed hash (HMAC) of the header and payload, made with a secret only the server knows. If a client edits the payload, say changing the user ID, the signature no longer matches, and verification fails. They can't produce a new valid one without the secret. So the secret must be long and random (at least 32 characters or 256 bits for HS256), kept out of the code and never sent to clients. Always verify against a fixed expected algorithm and never accept alg none.
- After: The signature is created from the header and payload using a secret only the server knows. If a client edits the payload, say changing the user ID, the signature no longer matches, and verification fails. They can't make a new valid one without the secret. So the secret must be long, random and kept out of the code.

**How do JWT expiry times work, and how long should they be?**

- Before: The exp claim holds a timestamp after which the token is invalid, and the server checks it on every verification. Libraries set it from an option like expiresIn. Access tokens should be short-lived, such as 5 to 15 minutes, because if one is stolen it can only be abused for a short time. Longer sessions are handled with refresh tokens. A long-lived access token is a risk, because it can't be revoked easily.
- After: The exp claim holds a timestamp after which the token is invalid, and the server checks it on every request. Access tokens should be short-lived, such as 5 to 15 minutes, so a stolen one can only be abused briefly. Longer sessions are handled with refresh tokens.

**How does a client send a JWT, and what is the Bearer format?**

- Before: The client puts it in the Authorization header: Authorization: Bearer <token>. Bearer means whoever holds the token gets access, so it must be sent over HTTPS only. The server reads the header, verifies the signature and expiry, loads the user and attaches it to the request. If anything fails it returns 401. Tokens can also travel in a cookie, which the browser sends automatically.
- After: The client puts it in the Authorization header: Authorization: Bearer <token>. Bearer means whoever holds the token gets access, so it must be sent over HTTPS only. The server verifies the signature and expiry, loads the user and returns 401 if anything fails.

**What happens when a logged-in user opens a protected route?**

- Before: The client sends the token with the request. Server-side middleware verifies the signature and expiry, then checks that the user still exists and didn't change their password after the token was issued. If all pass, the request goes on to the handler, and the user is attached so later authorization checks (like role) can use it. If any check fails, the server returns 401 and the handler never runs.
- After: The client sends the token with the request. Middleware on the server verifies the signature and expiry, and checks that the user still exists. If it passes, the user is attached to the request and it goes on to the handler, which can then check things like role. If any check fails, the server returns 401 and the handler never runs.

**Where should the client store a JWT?**

- Before: There's a trade-off. localStorage is easy, but any script on the page can read it, so one XSS hole leaks the token. An HttpOnly cookie can't be read by JavaScript, which defeats token theft through XSS, but because the browser sends it automatically you need protection against CSRF, with SameSite and the Secure flag. I prefer an HttpOnly, Secure, SameSite cookie. Keeping an access token only in memory and refreshing it from an HttpOnly cookie is another common pattern.
- After: There's a trade-off. localStorage is easy, but any script on the page can read it, so one XSS hole leaks the token. An HttpOnly cookie can't be read by JavaScript, which protects against that, but the browser sends it automatically, so you need CSRF protection like SameSite. I prefer an HttpOnly, Secure, SameSite cookie.

**What is a refresh token, and why use one?**

- Before: A refresh token is a long-lived credential used only to get new access tokens. The access token lives for minutes, so a leak does limited harm, while the user stays logged in for days or weeks without entering their password again. The refresh token is stored more safely (an HttpOnly cookie), sent only to the refresh endpoint and kept on the server in a database, so it can be revoked. Best practice is rotation: each use issues a new one and invalidates the old one.
- After: A refresh token is a long-lived credential used only to get new access tokens. The access token lives for minutes, so a leak does limited harm, while the user stays logged in for days without re-entering their password. The server keeps refresh tokens in a database, so it can revoke them.

**How can you revoke a JWT before it expires?**

- Before: Because the server doesn't store JWTs, you have to add some state. Common options are a denylist of revoked token IDs (the jti claim) that's checked on each request, with entries removed once the tokens would have expired anyway, or a per-user token version or password-changed timestamp that tokens are compared against. Short access token lifetimes plus revocable refresh tokens are the usual compromise. Sessions revoke easily, because you delete the server-side record.
- After: Because the server doesn't store JWTs, you have to add some state. A common option is a denylist of revoked token IDs that's checked on each request. Another is storing a token version or password-changed time per user and comparing it. Short access tokens plus revocable refresh tokens are the usual compromise.

**What's the difference between a 401 and a 403 response?**

- Before: 401 Unauthorized really means unauthenticated: the request has no credentials or invalid ones, such as a missing or expired token, so the server doesn't know who you are. The client can fix it by logging in. 403 Forbidden means the server knows who you are but you aren't allowed to do this, such as a regular user calling an admin route, so logging in again won't help. A common mistake is returning 401 for both. Some APIs return 404 instead of 403 to hide that a resource exists.
- After: 401 Unauthorized really means unauthenticated: the request has no valid credentials, such as a missing or expired token, so the server doesn't know who you are. Logging in can fix it. 403 Forbidden means the server knows who you are but you aren't allowed to do this, such as a regular user calling an admin route.

**How should a password reset flow work?**

- Before: The user asks for a reset with their email. The server creates a long random token, stores only its hash with an expiry of around 10 to 60 minutes, and emails a link containing the plain token. When the user opens the link and sets a new password, the server hashes the token from the URL, finds a matching unexpired record, saves the new password hash and deletes the token. Respond the same way whether or not the email exists, so you don't reveal who has an account.
- After: The user asks for a reset with their email. The server creates a long random token, stores only its hash with a short expiry, and emails a link containing it. When the user sets a new password, the server checks the token, saves the new password hash and deletes the token.

**Why hash reset tokens in the database, and why is SHA-256 enough for them?**

- Before: A reset token works like a temporary password. If the database leaks and the tokens are in plain text, an attacker can take over accounts. Hashing means a leak gives them only hashes, which can't be turned back into a working link. Unlike passwords, the tokens are long random values, so no one can guess them or find them in a wordlist. That means a fast hash like SHA-256 is fine, and a slow one like bcrypt isn't needed.
- After: A reset token works like a temporary password, so if the database leaks with plain-text tokens, an attacker can take over accounts. Hashing means a leak gives only hashes. Unlike passwords, the tokens are long random values that can't be guessed, so a fast hash like SHA-256 is fine and bcrypt isn't needed.

## Cookies, Same-Origin Policy and CORS (05-cookies-and-cors.md)

**What is a cookie, and how does it get from the server to the browser and back?**

- Before: A cookie is a small piece of data that a server asks the browser to store. The server sends a Set-Cookie response header, and the browser then includes the cookie in a Cookie header on every later request to that site that matches its domain, path and flags. Cookies are how stateless HTTP remembers things like a session ID, login or preference. They're limited to roughly 4KB each.
- After: A cookie is a small piece of data that a server asks the browser to store. The server sends a Set-Cookie response header, and the browser then sends the cookie back in a Cookie header on later requests to that site. Cookies are how stateless HTTP remembers things like a session ID, login or preference.

**What does the HttpOnly flag do?**

- Before: HttpOnly makes the cookie invisible to JavaScript: document.cookie can't read it, though the browser still sends it with requests. That stops an XSS attack from stealing the value, so it should be set on session and auth cookies. It doesn't stop XSS from making requests on the user's behalf from inside the page. It also doesn't stop the cookie being changed by the browser or sent in a CSRF attack.
- After: HttpOnly makes the cookie invisible to JavaScript: document.cookie can't read it, though the browser still sends it with requests. That stops an XSS attack from stealing the value, so it should be set on session and auth cookies. It doesn't protect against CSRF.

**What does the Secure flag do?**

- Before: Secure tells the browser to send the cookie only over HTTPS, never over plain HTTP. Without it, the cookie could be read by anyone on the network if the user visits an http:// URL. Auth cookies should always have it in production. Browsers allow Secure cookies on localhost during development.
- After: Secure tells the browser to send the cookie only over HTTPS, never over plain HTTP. Without it, the cookie could be read by anyone on the network if the user visits an http:// URL. Auth cookies should always have it in production.

**What does the SameSite attribute do?**

- Before: SameSite controls whether the browser sends a cookie on cross-site requests. Strict sends it only when the request comes from the same site. Lax also sends it on top-level navigations that use safe methods, like clicking a link, but not on cross-site POSTs, images or fetches. This is the default in modern browsers. None sends it everywhere and must be used with Secure. Lax or Strict is the main defense against CSRF.
- After: SameSite controls whether the browser sends a cookie on cross-site requests. Strict never sends it cross-site. Lax sends it only when the user clicks a link to your site, and it's the modern default. None sends it everywhere and requires Secure. Lax or Strict is the main defense against CSRF.

**What's the difference between the Expires and Max-Age cookie attributes?**

- Before: Both say when the cookie is deleted. Expires is an absolute date, and Max-Age is the number of seconds from now, which avoids clock differences, and it wins if both are set. A cookie with neither is a session cookie and is deleted when the browser session ends. The browser does the deleting. The server can't, apart from sending an expired cookie to overwrite it.
- After: Both say when the cookie is deleted. Expires is an absolute date, and Max-Age is the number of seconds from now. A cookie with neither is a session cookie and is deleted when the browser closes. The server can't delete a cookie itself, so it overwrites it with one that has already expired.

**How do Domain and Path scope a cookie?**

- Before: Path limits the cookie to URLs under that path, with / meaning the whole site. If you set no Domain, the cookie goes only to the exact host that set it. Setting Domain=example.com also makes it available to every subdomain, which widens the exposure, so leave it off unless you need to share across subdomains. Both must match to overwrite or delete it.
- After: Path limits the cookie to URLs under that path, with / meaning the whole site. If you set no Domain, the cookie goes only to the exact host that set it. Setting Domain=example.com also shares it with every subdomain, which widens the exposure, so leave it off unless you need that.

**How do you log a user out when you use cookies?**

- Before: Delete the cookie by sending a Set-Cookie with the same name, domain and path and an expiry in the past (or Max-Age=0), or overwrite it with a short-lived dummy value. If it's a server session, also delete the session record on the server. With a JWT in a cookie, clearing the cookie only removes it from that browser. The token itself stays valid until it expires, unless you've added revocation.
- After: Clear the cookie by sending a Set-Cookie with the same name and an expiry in the past. If it's a server session, also delete the session record on the server. With a JWT in a cookie, clearing the cookie only removes it from that browser, and the token stays valid until it expires.

**What is the same-origin policy?**

- Before: It's a browser security rule that stops a page from reading data from a different origin. An origin is the combination of scheme, host and port, so https://a.com, http://a.com and https://a.com:8080 are all different origins. Without it, any website you visit could use your logged-in session to read your email or bank account. The policy limits reading responses, but it doesn't always stop the request being sent.
- After: It's a browser security rule that stops a page from reading data from a different origin. An origin is the combination of scheme, host and port, so https://a.com, http://a.com and https://a.com:8080 are all different origins. Without it, any website you visit could use your logged-in session to read your email or bank account.

**What is CORS, and why do you need it?**

- Before: CORS (Cross-Origin Resource Sharing) is how a server tells browsers which other origins may read its responses, as a controlled relaxation of the same-origin policy. You need it when a front end on one origin, like localhost:3000, calls an API on another, like api.example.com. The server opts in with headers such as Access-Control-Allow-Origin. The browser enforces CORS, so it doesn't apply to server-to-server requests or tools like curl.
- After: CORS (Cross-Origin Resource Sharing) is how a server tells browsers which other origins may read its responses. You need it when a front end on one origin, like localhost:3000, calls an API on another. The server opts in with headers such as Access-Control-Allow-Origin. Only browsers enforce it, not tools like curl.

**What is a preflight request?**

- Before: For requests that could be risky, the browser first sends an OPTIONS request asking if the real one is allowed. It includes Origin, Access-Control-Request-Method and Access-Control-Request-Headers. The server must answer with Access-Control-Allow-Origin, Access-Control-Allow-Methods and Access-Control-Allow-Headers. Only then does the browser send the real request. A preflight is triggered by methods like PUT, PATCH or DELETE, custom headers such as Authorization, or a JSON Content-Type. Access-Control-Max-Age lets the browser cache the answer.
- After: For risky requests, the browser first sends an OPTIONS request asking if the real one is allowed. The server answers with Access-Control-Allow-* headers, and only then does the browser send the real request. PUT, DELETE, a custom header like Authorization, or a JSON Content-Type can trigger it.

**How do you send cookies in a cross-origin request?**

- Before: Both sides must opt in. The client sets credentials: 'include' on fetch (or withCredentials on XHR). The server must respond with Access-Control-Allow-Credentials: true and an explicit Access-Control-Allow-Origin naming the origin, because the wildcard * isn't allowed with credentials. The cookie also needs a suitable SameSite setting: a cross-site request needs SameSite=None with Secure, and Lax or Strict cookies won't be sent.
- After: Both sides must opt in. The client sets credentials: 'include' on fetch. The server must respond with Access-Control-Allow-Credentials: true and an explicit Access-Control-Allow-Origin naming the origin, because the wildcard * isn't allowed with credentials. The cookie also needs SameSite=None with Secure for a cross-site request.

**You get a CORS error in the console. How do you debug it?**

- Before: First, remember the browser blocks the response, so the request usually reached the server, and the fix is on the server: it must send the right Access-Control-Allow-Origin header, and answer preflight OPTIONS requests. Check the Network tab for the OPTIONS request and the response headers. Common mistakes are a wrong origin, a missing allowed header like Authorization, using * with credentials, or an error response (like a 500) that doesn't carry the CORS headers. A dev proxy avoids the problem locally.
- After: The browser blocks the response, so the request usually reached the server, and the fix is on the server. It must send the right Access-Control-Allow-Origin header and answer preflight OPTIONS requests. Check the Network tab for the OPTIONS request. Common mistakes are a wrong origin or using * with credentials.

**Does CORS protect your API from attackers?**

- Before: No. CORS only controls what a browser lets JavaScript on other sites read. Anyone can call your API with curl, Postman or a script, and a simple cross-site request, like a form POST, is still sent to the server even if the response is blocked. You still need authentication, authorization and CSRF protection. Don't set Access-Control-Allow-Origin: * on an API that uses cookies, and don't reflect any Origin back.
- After: No. CORS only controls what a browser lets JavaScript on other sites read. Anyone can call your API with curl or a script, and a simple cross-site request like a form POST is still sent even if the response is blocked. You still need authentication, authorization and CSRF protection.

## Web Security (06-web-security.md)

**What is cross-site scripting (XSS), and what are its types?**

- Before: XSS is when an attacker gets their JavaScript to run in another user's browser, on your site's origin. It can then read the page, steal tokens that aren't HttpOnly, and act as the user. In stored XSS, the script is saved on the server, like in a comment, and served to everyone. In reflected XSS, it comes from a URL or form and is echoed back in the response. DOM-based XSS happens when client-side code puts untrusted input into the page unsafely.
- After: XSS is when an attacker gets their JavaScript to run in another user's browser on your site, so it can steal data and act as the user. In stored XSS, the script is saved on the server, like in a comment. In reflected XSS, it comes from a URL and is echoed back. DOM-based XSS comes from client-side code inserting untrusted input unsafely.

**How do you prevent XSS?**

- Before: Treat all user input as data, and escape it for the place it's output: HTML, attribute, URL or JavaScript. Modern frameworks like React escape by default, so avoid raw-HTML escape hatches such as innerHTML and dangerouslySetInnerHTML, and sanitize with a library like DOMPurify if you must render HTML. Add a Content-Security-Policy header to limit which scripts can run, set HttpOnly on session cookies, and validate input on the server.
- After: Treat all user input as data, and escape it when you output it. Modern frameworks like React escape by default, so avoid raw-HTML escape hatches such as innerHTML and dangerouslySetInnerHTML, and sanitize with a library like DOMPurify if you must render HTML. Also add a Content-Security-Policy header and set HttpOnly on session cookies.

**What is cross-site request forgery (CSRF)?**

- Before: CSRF tricks a logged-in user's browser into sending an unwanted request to a site where they're authenticated. If the site uses cookies, the browser attaches them automatically, so a hidden form on a malicious page that POSTs to your bank would look like a real request. The attacker can't read the response, but they can trigger state changes like changing an email or transferring money. It only works against authentication that the browser sends by itself, like cookies.
- After: CSRF tricks a logged-in user's browser into sending an unwanted request to a site they're authenticated on. Because the browser attaches cookies automatically, a hidden form on a malicious page that POSTs to your bank looks like a real request. The attacker can trigger actions, like transferring money, but can't read the response.

**How do you defend against CSRF?**

- Before: Set SameSite=Lax or Strict on cookies, which stops browsers from sending them on cross-site requests. For stronger protection, use CSRF tokens: a random value tied to the session that the server includes in the page, and which must come back in a form field or header, because an attacker's site can't read it. Never change state with GET requests, and consider checking the Origin header. Tokens in an Authorization header aren't sent automatically, so they aren't affected by CSRF.
- After: Set SameSite=Lax or Strict on cookies, which stops browsers from sending them on cross-site requests. For stronger protection, use CSRF tokens: a random value the server puts in the page and expects back in a form field or header, which an attacker's site can't read. Also never change state with GET requests.

**What is SQL injection, and how do you prevent it?**

- Before: SQL injection happens when user input is concatenated into a SQL string, so the input is run as SQL. An input like ' OR '1'='1 can bypass a login, or ; DROP TABLE users could destroy data. Prevent it with parameterized queries (prepared statements), where the database receives the query and the values separately and never treats a value as code. ORMs do this by default. Also give the database account the least privileges it needs and validate input.
- After: SQL injection happens when user input is concatenated into a SQL string, so the input runs as SQL. An input like ' OR '1'='1 can bypass a login. Prevent it with parameterized queries (prepared statements), where the database receives the query and the values separately and never treats a value as code. ORMs do this by default.

**What is NoSQL injection?**

- Before: It's injection against databases like MongoDB, where the attacker sends query operators instead of plain values. If a login passes the request body straight into a query and the client sends {"email": {"$gt": ""}, "password": {"$gt": ""}}, the filter matches the first user without knowing any credentials. Defend by validating that input is the expected type (a string, not an object), stripping or rejecting keys starting with $ or containing dots, and using schema validation.
- After: It's injection against databases like MongoDB, where the attacker sends query operators instead of plain values. If a login passes the request body straight into a query, sending {"password": {"$gt": ""}} can match any user without knowing the password. Defend by validating that input is the expected type, like a string and not an object.

**What is a brute force attack, and how do you defend against it?**

- Before: Brute force means trying huge numbers of passwords against an account until one works. Credential stuffing uses leaked email and password pairs from other sites. Defend with rate limiting per IP and per account, slow or temporary lockouts, a slow password hash such as bcrypt, strong password rules, multi-factor authentication and monitoring for failed logins. Responses should stay the same whether the user or password was wrong.
- After: Brute force means trying huge numbers of passwords against an account until one works. Defend with rate limiting, temporary lockouts, a slow password hash such as bcrypt, strong password rules and multi-factor authentication. Responses should stay the same whether the user or the password was wrong.

**What is rate limiting, and how does it work?**

- Before: Rate limiting caps how many requests a client can make in a time window, for example 100 per hour per IP, and returns 429 Too Many Requests with a Retry-After header when the limit is exceeded. It's usually keyed by IP address, API key or user, and uses counters in memory or in a shared store like Redis when you run several servers. Apply stricter limits to sensitive routes like login and password reset. It reduces brute force, scraping and some denial-of-service traffic.
- After: Rate limiting caps how many requests a client can make in a time window, for example 100 per hour per IP, and returns 429 Too Many Requests beyond that. Apply stricter limits to sensitive routes like login. It reduces brute force, scraping and some denial-of-service traffic.

**What is a denial-of-service (DoS) attack, and how do you reduce the risk?**

- Before: A DoS attack tries to make a service unavailable by overwhelming it with requests or by sending requests that are very costly to handle. When it comes from many machines it's a DDoS. Mitigations: rate limiting, a limit on request body size, timeouts, pagination limits on queries, caching and a CDN or a cloud provider's DDoS protection in front. Also avoid slow code paths that one request can trigger, and watch your costs and metrics so you notice early.
- After: A DoS attack tries to make a service unavailable by overwhelming it with requests or by sending requests that are very costly to handle. When it comes from many machines it's a DDoS. Mitigations include rate limiting, limits on request size, timeouts, pagination limits, caching and a CDN or a cloud provider's DDoS protection in front.

**What is a ReDoS attack, or an "evil regex"?**

- Before: Regular expression denial of service happens when a regex with nested or overlapping repetition, like (a+)+$, takes exponential time on certain inputs because of backtracking. One crafted string can lock up a single-threaded server like Node. Avoid user-controlled patterns, avoid nested quantifiers, set a limit on the input length, use a linear-time engine such as RE2 where you can, and test regexes with long, nearly matching inputs.
- After: Regular expression denial of service happens when a badly written regex, like (a+)+$, takes extremely long on certain inputs. One crafted string can lock up a single-threaded server like Node. Avoid nested repeats in patterns, never use user-controlled patterns, and limit the input length.

**What is HTTP parameter pollution?**

- Before: It's sending the same parameter more than once, like ?sort=price&sort=name, to confuse code that expects a single value. Many frameworks turn repeats into an array. Code that expects a string might crash, skip a validation check or behave differently from a proxy in front of it. Defend by validating types, taking only the expected value, or rejecting duplicates, except for parameters that are meant to be lists.
- After: It's sending the same parameter more than once, like ?sort=price&sort=name, to confuse code that expects a single value. Many frameworks turn repeats into an array, so code that expects a string might crash or skip a validation check. Defend by validating types and taking only the value you expect.

**What's the difference between validating and sanitizing input?**

- Before: Validation checks that input matches what you expect (type, length, format, range) and rejects it if not. Sanitizing cleans or transforms input, like removing dangerous characters or HTML. Do both on the server, because client-side checks are for user experience and can be bypassed. Prefer an allowlist of what's valid over a blocklist of what's bad. Escaping at output time and parameterized queries are still needed, because sanitizing alone is easy to get wrong.
- After: Validation checks that input matches what you expect (type, length, format) and rejects it if not. Sanitizing cleans the input, like removing dangerous characters or HTML. Do both on the server, because client-side checks can be bypassed. Escaping on output and parameterized queries are still needed.

**What are security headers, and which ones matter most?**

- Before: They're response headers that tell the browser to apply protections. Strict-Transport-Security forces HTTPS. Content-Security-Policy restricts where scripts and other content can load from, which limits XSS damage. X-Content-Type-Options: nosniff stops the browser guessing content types. X-Frame-Options or CSP frame-ancestors blocks clickjacking, where your site is hidden inside a frame on a malicious page. Referrer-Policy limits what's sent in the Referer header. Most frameworks have a middleware to set sensible defaults.
- After: They're response headers that tell the browser to apply protections. Strict-Transport-Security forces HTTPS. Content-Security-Policy restricts where scripts can load from, which limits XSS damage. X-Frame-Options blocks clickjacking, where your site is hidden in a frame on a malicious page. Middleware can set sensible defaults.

**How do you avoid leaking information in error responses and login flows?**

- Before: Don't send stack traces, SQL errors or file paths to clients, since they tell attackers how the system works. Log the details on the server and return a generic message and the right status code. For login and password reset, respond the same way whether or not the account exists, and keep response times similar, so attackers can't tell which emails are registered (user enumeration). Never log passwords or tokens.
- After: Don't send stack traces, SQL errors or file paths to clients, since they tell attackers how the system works. Log the details on the server and return a generic message. For login and password reset, respond the same whether or not the account exists, so attackers can't find out which emails are registered.

