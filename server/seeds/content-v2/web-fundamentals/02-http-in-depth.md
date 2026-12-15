# Set: HTTP in Depth
Description: HTTP messages, methods and their semantics (safe and idempotent), status codes, headers, caching and the differences between HTTP versions.

Q: What is HTTP, and why is it called stateless?
A: HTTP (HyperText Transfer Protocol) is the set of rules clients and servers use to exchange requests and responses. It's stateless because each request is handled on its own, and the server remembers nothing about earlier ones. Anything that needs memory, like a login, is added on top with cookies, sessions or tokens.

Q: What are the parts of an HTTP request?
A: A request has a start line, headers and an optional body. The start line holds the method, the path and the HTTP version, like GET /users/42 HTTP/1.1. Headers are key-value pairs with metadata, like Content-Type and Authorization. The body carries data, such as JSON for a POST.

Q: What are the parts of an HTTP response?
A: A response has a status line, headers and an optional body. The status line holds the HTTP version and a status code with a short message, like HTTP/1.1 404 Not Found. Headers carry metadata such as Content-Type and Set-Cookie. The body holds the content: HTML, JSON, an image and so on.

Q: What are the main HTTP methods?
A: GET reads data, POST creates a resource or triggers an action, PUT replaces a resource, PATCH changes part of a resource and DELETE removes it. They map onto create, read, update and delete (CRUD). Two others come up often: HEAD returns only the headers of a GET, and OPTIONS asks what a server allows, as in CORS preflights.

Q: What's the difference between GET and POST?
A: GET asks for data and must not change anything on the server. Its parameters go in the URL, so it can be cached, bookmarked, repeated safely and is stored in logs and history. POST sends data in the body to create something or trigger an action. It isn't cached by default, and repeating it can create duplicates. Never put secrets in a GET URL.

Q: What's the difference between PUT and PATCH?
A: PUT replaces the whole resource with the body you send, so fields you leave out are removed or reset. PATCH changes only the fields you send, so it's the usual choice for editing a few fields. PUT is idempotent: sending it twice gives the same result as sending it once.

Q: What do safe and idempotent mean for HTTP methods?
A: A safe method doesn't change anything on the server, like GET. An idempotent method has the same effect whether you send it once or many times, like GET, PUT and DELETE. POST isn't idempotent, so a retry can create a duplicate. That's also why a link that deletes data through GET is dangerous: browsers and crawlers can send GETs freely.

Q: What do the status code ranges mean?
A: The first digit gives the class. 1xx is informational, 2xx is success, 3xx is redirection, 4xx is a client error (the request was wrong) and 5xx is a server error (the request was fine, but the server failed). Clients and monitoring tools react to the class, so use the right one.

Q: When do you use 200, 201 and 204?
A: 200 OK means the request succeeded and the response usually has a body. 201 Created means a new resource was created, typically after a POST, and it's good practice to return the new resource. 204 No Content means success with no body at all, which suits a DELETE.

Q: What's the difference between the redirect codes 301, 302 and 304?
A: 301 Moved Permanently tells clients and search engines the URL has changed for good. 302 Found is a temporary redirect, and the original URL stays the right one. 304 Not Modified isn't really a redirect: it means your cached copy is still valid, so the server sends no body.

Q: When do you return 400, 404, 409 and 422?
A: 400 Bad Request means the request is malformed or invalid, like broken JSON or a missing field. 404 Not Found means the resource doesn't exist. 409 Conflict means the request clashes with the current state, like signing up with an email that already exists. 422 means the format was fine but the data failed validation.

Q: What do 429, 500, 502 and 503 mean?
A: 429 Too Many Requests means the client hit a rate limit. 500 Internal Server Error means something went wrong in the server's own code. 502 Bad Gateway means a proxy or gateway got a bad response from the server behind it. 503 Service Unavailable means the server is overloaded or down for maintenance, so try again later.

Q: Which status codes would a REST API return for a create, update, delete and not-found case?
A: Creating returns 201 with the new resource. A successful update returns 200 with the updated resource. A successful delete returns 204. A missing resource returns 404 and invalid input returns 400. A missing login returns 401, no permission returns 403 and an unexpected failure returns 500.

Q: What are HTTP headers, and which ones come up most often?
A: Headers are key-value pairs sent with a request or response that describe the message and control behavior. Common ones are Content-Type (format of the body), Accept (formats the client wants), Authorization (credentials), Cookie and Set-Cookie, Cache-Control, Location (for redirects), and the Access-Control-* family for CORS.

Q: What's the difference between the Content-Type and Accept headers?
A: Content-Type says what format the body of this message is in. A client sending JSON sets Content-Type: application/json so the server knows how to parse it, and the server sets it on responses too. Accept is sent by the client and lists the formats it wants back.

Q: How do Cache-Control and ETag work together?
A: Cache-Control tells the browser how long it may reuse a response, for example max-age=3600 for one hour. ETag identifies the current version of a resource. Once the cached copy expires, the browser asks if it changed, and if not the server replies 304 Not Modified with no body, which saves bandwidth.

Q: What's the difference between HTTP/1.1, HTTP/2 and HTTP/3?
A: HTTP/1.1 handles one request at a time per connection, so browsers open several. HTTP/2 sends many requests over one connection at once (multiplexing). HTTP/3 does the same over QUIC, which is faster to set up. Methods, status codes and headers work the same in all of them.
