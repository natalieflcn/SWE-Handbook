# Set: Backend Practices: Threads, Caching and Deployment
Description: Everyday backend topics a junior is asked about: processes vs threads, caching basics, designing a signup and login flow, and building a feature from database to UI.

Q: What's the difference between a process and a thread, and where does Node fit?
A: A process is a running program with its own memory. A thread runs inside a process and shares its memory with other threads. Node runs your JavaScript on one main thread, and for CPU-heavy work you can start worker threads or child processes.

Q: What is caching, and why would a backend use it?
A: Caching stores the result of slow or repeated work, like a database query, so later requests can reuse it. It makes responses faster and takes load off the database. The trade-off is stale data, because the cached copy can fall behind. Common stores are Redis, memory and CDNs.

Q: What's the difference between cache-aside and write-through caching?
A: In cache-aside, the app checks the cache first. On a miss it reads the database and saves the result in the cache. In write-through, every write goes to both the cache and the database, so the cache stays fresh but writes are slower. Cache-aside is the most common.

Q: How do you stop cached data from going stale?
A: Give each entry a time to live (TTL) so it expires on its own, and invalidate it when the underlying data changes, for example by deleting the key after an update. A short TTL gives fresher data but more database hits. Example: cache a product list for 60 seconds and delete that key whenever an admin edits a product.

Q: How would you design a basic signup and login flow?
A: Signup: validate the input, hash the password with bcrypt, save the user, and never return the hash. Login: find the user by email, compare the password with the hash, and issue a session cookie or a JWT. Give the same vague error for a wrong email or password, and use HTTPS.

Q: How would you build a feature end to end, from a database table to a React component?
A: Work from the bottom up. Create the table and migration, then an API route with validation, and test it with curl or Postman. On the frontend, call the endpoint with fetch, handle loading and error states, and render the result in a component. Then try the whole path in the browser.
