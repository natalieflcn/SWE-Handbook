# Set: Node.js Fundamentals and Architecture
Description: What Node.js is, what V8 and libuv do, why one thread can serve many users, when Node fits, and how to deal with blocking, CPU-heavy work and multiple cores.

Q: What is Node.js, and what is it not?
A: Node.js is a JavaScript runtime: it runs JavaScript outside the browser using Google's V8 engine, plus APIs for the file system, networking, processes and more. It is not a language and not a web framework. Express is a framework built on top of it. Unlike the browser, Node has no window or DOM, but it has process, Buffer, fs and http.

Q: Why is Node.js used for backend development?
A: You write the server in the same language as the front end, so teams can share code and skills. Its non-blocking I/O handles many connections with little memory. The npm ecosystem is also very large.

Q: When is Node.js a good fit, and when is it a poor one?
A: It fits I/O-heavy work: APIs talking to a database, real-time apps like chat, and streaming. It's a poor fit for sustained CPU-heavy work like video encoding, because that blocks the single JavaScript thread. For that, use worker threads or another service.

Q: What do V8 and libuv each do in Node.js?
A: V8 is Google's JavaScript engine. It compiles your JavaScript to machine code and manages memory. libuv is a C library that gives Node its event loop, asynchronous I/O and the thread pool. So V8 runs your code, and libuv handles waiting on the outside world.

Q: Besides V8 and libuv, what else does Node.js bundle?
A: Node bundles a few C and C++ libraries for specific jobs: llhttp parses HTTP, c-ares does DNS lookups, OpenSSL handles cryptography and TLS, and zlib does compression. Node's core modules like fs, http and crypto wrap these libraries and libuv, so you rarely touch them directly.

Q: Is Node.js really single-threaded?
A: Your JavaScript runs on one main thread, so only one piece runs at a time. But Node has other threads behind the scenes, like libuv's thread pool for file system and crypto work. So it's single-threaded for your code, not for the whole process.

Q: What happens when you run node app.js?
A: Node starts the process, sets up V8 and libuv, then runs your entry file from top to bottom, loading modules as it goes and registering callbacks for timers, I/O and events. Then it starts the event loop. It keeps looping while there is pending work and exits when nothing is left.

Q: How can a single thread serve thousands of users at once?
A: Most server work is waiting for a database, disk or network. Node starts that work, lets the operating system do the waiting, and moves on to the next request. When it finishes, the event loop runs the callback. One long-running callback would hold everyone up.

Q: What's the difference between blocking and non-blocking code in Node?
A: Blocking code makes the thread wait until the operation finishes, like fs.readFileSync. Non-blocking code starts the operation and returns right away, and a callback or promise delivers the result later. In a server, one blocking call stalls every other request.

Q: Is it ever fine to use a synchronous function like readFileSync?
A: Yes, in startup code. Reading a config file with readFileSync before the server starts blocks nothing that matters. Inside a request handler it blocks every other user, so use fs/promises there.

Q: How do you read a file without blocking, and what does the callback look like?
A: Use the asynchronous API. With callbacks: fs.readFile('data.txt', 'utf-8', (err, data) => { if (err) return handle(err); use(data); }). Callbacks are error-first. Today you'd usually write const data = await fs.promises.readFile('data.txt', 'utf-8') inside try/catch.

Q: How do you use built-in modules like fs, path or http?
A: Import them by name. In CommonJS: const fs = require('fs'). In ES modules: import fs from 'fs'. The node: prefix, like node:fs, makes it clear it's a core module. Core modules need no installation. Common ones are fs for files, path for building paths, http for servers, events, crypto and os.

Q: How would you handle CPU-intensive work in a Node server?
A: Move it off the main thread so the event loop stays responsive. Use worker_threads to run JavaScript in separate threads in the same process. Or use a separate service, or a job queue like BullMQ with worker processes. Don't leave heavy work inside a request handler.

Q: How do you use multiple CPU cores with Node.js?
A: One Node process uses one core for JavaScript, so to use more you run several processes. The built-in cluster module does this, as do PM2 or containers behind a load balancer. worker_threads is different: it splits CPU-heavy work inside one process.
