# Set: How the Web Works
Description: Clients and servers, what happens when you load a page, DNS, TCP/IP, HTTPS, static vs dynamic sites, server-rendered vs API-powered sites, and the Network tab.

Q: What is the client-server model?
A: Clients, like browsers or mobile apps, send requests to servers, which store data and run application logic, then send back responses. The client handles the interface, and the server handles things like databases, authentication and business rules. A server can be a physical machine or a program running on one, and one server serves many clients.

Q: What is the request-response model?
A: The client always starts: it sends a request to a server, and the server sends back one response with the data or the result. The server doesn't push anything on its own in plain HTTP. Loading a web page is this model in action: the browser requests the HTML, then makes more requests for the CSS, JavaScript and images the HTML references.

Q: What are the parts of a URL?
A: Take https://shop.example.com/products/42?sort=price#reviews. https is the scheme (protocol), shop.example.com is the host, /products/42 is the path, sort=price is the query string and reviews is the fragment. A port can follow the host, but it's usually left out because the scheme has a default.

Q: What happens when you type a URL into the browser and press Enter?
A: The browser finds the server's IP address through DNS. It opens a connection to that server (with a TLS handshake for HTTPS) and sends an HTTP request. The server responds with HTML, and the browser parses it, requests the CSS, JavaScript and images it references, then builds the page and paints it on screen.

Q: What is DNS, and how does a lookup work?
A: DNS (Domain Name System) turns a domain name like example.com into the IP address of the server. The browser checks its own cache first, then the operating system's, then asks a DNS resolver, which looks the answer up through other DNS servers if it doesn't know it. Results are cached so repeat visits are fast.

Q: What do TCP and IP do?
A: They're the core protocols of the internet. IP (Internet Protocol) handles addressing and routing, so data packets reach the right destination. TCP (Transmission Control Protocol) sits on top and makes delivery reliable: it numbers the packets, resends any that get lost and puts them back in order. HTTP normally runs on top of TCP.

Q: When would you use UDP instead of TCP?
A: Use UDP when speed matters more than perfect delivery. It sends packets without a connection, retransmission or ordering, so there's less delay. Video calls, live streaming and online games use it, because a late packet is useless. TCP suits things that must arrive complete, like web pages and downloads.

Q: What's the difference between HTTP and HTTPS?
A: HTTPS is HTTP sent over a TLS-encrypted connection. It gives you encryption, so no one on the network can read the traffic, and integrity, so it can't be changed in transit. The server's certificate also proves you're talking to the real domain. Without it, anyone on the path, like public Wi-Fi, could read passwords and cookies.

Q: Why does loading one page take many requests, and can they run in parallel?
A: The first response is only the HTML, and every CSS file, script, image and font it references needs its own request. They can run in parallel, but browsers limit how many connections they open per server, so some requests wait. HTTP/2 lets many requests share one connection. Fewer and smaller files, caching and a CDN make pages load faster.

Q: What's the difference between front-end and back-end development?
A: The front end is everything that runs in the browser: the HTML, CSS and JavaScript that make up the interface users see and interact with. The back end is everything on the server: handling requests, business logic, authentication, talking to databases and returning responses. The front end consumes what the back end sends.

Q: What's the difference between a static and a dynamic website?
A: A static site is a set of pre-built files that the server returns exactly as stored, so every visitor gets the same page. A dynamic site runs server-side code on each request, often with a database, so the response can depend on the user. Static suits blogs and docs. Dynamic is needed for logins and carts.

Q: What's the difference between a server-rendered site and an API-powered site?
A: With server-side rendering, the server builds a complete HTML page for each request and the browser just displays it. In an API-powered site, the server returns raw data, usually JSON, and JavaScript in the browser builds the page. Server rendering gives a faster first load and easier SEO. The API approach feels more app-like.

Q: Why build an API instead of server-rendered pages?
A: One API can serve many kinds of clients: a web app, a mobile app, other servers or IoT devices. Front end and back end can then be built and deployed separately, by different teams. The trade-off is more work on the client, which has to fetch data and render it, plus extra concerns like CORS and token-based authentication.

Q: What is a CDN, and why do sites use one?
A: A CDN (Content Delivery Network) is a network of servers around the world that cache copies of your static files, like images, CSS and JavaScript. Users are served from a nearby location, so pages load faster and the origin server gets less load. It can also help absorb traffic spikes.

Q: What can you see in the browser's Network tab?
A: Every request the page makes, with its URL, method, status code, size and timing. Selecting one shows the request and response headers, the payload you sent and the response body. I use it to check that a request went to the right URL, what the server returned and why a call failed.

Q: Why would you disable the cache while using the Network tab?
A: With the cache on, the browser may serve files from its cache, so you don't see a real request and might be testing old code. Ticking "Disable cache" (it applies while DevTools is open) forces every request to go to the server. It also shows true load times for a first-time visitor. A hard reload or an incognito window gives a similar result.

Q: What are Core Web Vitals, and why should frontend developers care about them?
A: They're Google's metrics for user experience, and they affect search ranking. LCP measures how fast the main content loads, INP measures how quickly the page responds to input, and CLS measures how much the layout jumps around. Smaller images and less JavaScript help.
