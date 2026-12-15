# nodejs: before and after

91 answers changed, 9 left as they were (not listed).

## Node.js Fundamentals and Architecture (01-nodejs-fundamentals.md)

**Why is Node.js used for backend development?**

- Before: It lets you write the server in the same language as the front end, and gives JavaScript access to system features the browser blocks, like files, sockets and child processes. Its non-blocking I/O model handles many concurrent connections with little memory. The npm ecosystem is also very large. Teams can share code, types and validation rules between client and server.
- After: You write the server in the same language as the front end, so teams can share code and skills. Its non-blocking I/O handles many connections with little memory. The npm ecosystem is also very large.

**When is Node.js a good fit, and when is it a poor one?**

- Before: It fits I/O-heavy work: REST or GraphQL APIs talking to a database, real-time apps like chat, streaming data, and server-rendered web apps. It is a poor fit for sustained CPU-heavy work like video encoding, image processing or big number crunching, because that blocks the single JavaScript thread. For those, use worker threads, a separate service, or another language.
- After: It fits I/O-heavy work: APIs talking to a database, real-time apps like chat, and streaming. It's a poor fit for sustained CPU-heavy work like video encoding, because that blocks the single JavaScript thread. For that, use worker threads or another service.

**What do V8 and libuv each do in Node.js?**

- Before: V8 is Google's JavaScript engine, written in C++. It parses and compiles JavaScript to machine code and manages memory with garbage collection. libuv is a C library that gives Node its event loop, asynchronous I/O across operating systems and the thread pool for work that can't be done asynchronously by the OS. V8 runs your code; libuv handles waiting on the outside world.
- After: V8 is Google's JavaScript engine. It compiles your JavaScript to machine code and manages memory. libuv is a C library that gives Node its event loop, asynchronous I/O and the thread pool. So V8 runs your code, and libuv handles waiting on the outside world.

**Besides V8 and libuv, what else does Node.js bundle?**

- Before: Node bundles C and C++ libraries for specific jobs: llhttp for parsing HTTP (older versions used http-parser), c-ares for asynchronous DNS lookups, OpenSSL for cryptography and TLS, and zlib for compression. Node's own core modules like fs, http and crypto are JavaScript wrappers over these, and over libuv, so you rarely touch them directly.
- After: Node bundles a few C and C++ libraries for specific jobs: llhttp parses HTTP, c-ares does DNS lookups, OpenSSL handles cryptography and TLS, and zlib does compression. Node's core modules like fs, http and crypto wrap these libraries and libuv, so you rarely touch them directly.

**Is Node.js really single-threaded?**

- Before: Your JavaScript runs on one main thread, so only one piece of JavaScript executes at a time. But the Node process has more threads behind the scenes: libuv's thread pool (4 by default) for file system, DNS lookups, crypto and compression, plus V8 threads for garbage collection. You can also start extra JavaScript threads yourself with worker_threads. So it's single-threaded for your code, not for the process.
- After: Your JavaScript runs on one main thread, so only one piece runs at a time. But Node has other threads behind the scenes, like libuv's thread pool for file system and crypto work. So it's single-threaded for your code, not for the whole process.

**What happens when you run node app.js?**

- Before: Node starts the process and initializes V8 and libuv. It then runs the top-level code of your entry file, resolving require calls and loading modules as it goes, and registers callbacks for timers, I/O and events. When the top-level code finishes, Node starts the event loop. It keeps looping while there are pending timers, I/O or open handles, and exits when nothing is left.
- After: Node starts the process, sets up V8 and libuv, then runs your entry file from top to bottom, loading modules as it goes and registering callbacks for timers, I/O and events. Then it starts the event loop. It keeps looping while there is pending work and exits when nothing is left.

**How can a single thread serve thousands of users at once?**

- Before: Because most server work is waiting for a database, disk or network. Node starts that work, hands the waiting to the operating system or thread pool, and moves on to the next request. When the work finishes, the event loop runs the callback. That is concurrency, not parallelism: many requests are in progress, but only one piece of JavaScript runs at a time. It breaks down if any callback runs for a long time.
- After: Most server work is waiting for a database, disk or network. Node starts that work, lets the operating system do the waiting, and moves on to the next request. When it finishes, the event loop runs the callback. One long-running callback would hold everyone up.

**What's the difference between blocking and non-blocking code in Node?**

- Before: Blocking code makes the thread wait until an operation finishes, so nothing else runs, like fs.readFileSync or a long loop. Non-blocking code starts the operation and returns right away, and a callback, promise or event delivers the result later. In a server, one blocking call in a handler stalls every other request, because they all share one thread.
- After: Blocking code makes the thread wait until the operation finishes, like fs.readFileSync. Non-blocking code starts the operation and returns right away, and a callback or promise delivers the result later. In a server, one blocking call stalls every other request.

**Is it ever fine to use a synchronous function like readFileSync?**

- Before: Yes, in startup code. Top-level code runs once before the server accepts requests, so reading a config file or a template with readFileSync there blocks nothing that matters and keeps the code simple. Inside a request handler or any code that runs repeatedly, it blocks every other user, so use fs.readFile or fs/promises instead. Load static data once at startup, not on every request.
- After: Yes, in startup code. Reading a config file with readFileSync before the server starts blocks nothing that matters. Inside a request handler it blocks every other user, so use fs/promises there.

**How do you read a file without blocking, and what does the callback look like?**

- Before: Use the asynchronous API. With callbacks: fs.readFile('data.txt', 'utf-8', (err, data) => { if (err) return handle(err); use(data); }). Node callbacks are error-first: the first argument is the error or null. Today you would usually use promises: const data = await fs.promises.readFile('data.txt', 'utf-8') inside try/catch. Without the encoding you get a Buffer, not a string.
- After: Use the asynchronous API. With callbacks: fs.readFile('data.txt', 'utf-8', (err, data) => { if (err) return handle(err); use(data); }). Callbacks are error-first. Today you'd usually write const data = await fs.promises.readFile('data.txt', 'utf-8') inside try/catch.

**How do you use built-in modules like fs, path or http?**

- Before: Import them by name. In CommonJS: const fs = require('fs'). In ES modules: import fs from 'fs'. The node: prefix, like node:fs, makes it explicit that it's a core module and can't be shadowed by an npm package. Core modules need no installation. Common ones are fs for files, path for building paths, http for servers, events, stream, crypto and os.
- After: Import them by name. In CommonJS: const fs = require('fs'). In ES modules: import fs from 'fs'. The node: prefix, like node:fs, makes it clear it's a core module. Core modules need no installation. Common ones are fs for files, path for building paths, http for servers, events, crypto and os.

**How would you handle CPU-intensive work in a Node server?**

- Before: Move it off the main thread so the event loop stays responsive. Use worker_threads to run JavaScript in separate threads in the same process, sharing memory if needed. Alternatively use child_process, or a separate service or job queue like BullMQ with worker processes. For small jobs you can split work into chunks and yield with setImmediate between them, but a worker is cleaner for anything heavy.
- After: Move it off the main thread so the event loop stays responsive. Use worker_threads to run JavaScript in separate threads in the same process. Or use a separate service, or a job queue like BullMQ with worker processes. Don't leave heavy work inside a request handler.

**How do you use multiple CPU cores with Node.js?**

- Before: One Node process uses one core for JavaScript. To use more, run several processes. The built-in cluster module forks workers that share one server port, and a process manager like PM2 or containers behind a load balancer do the same thing. worker_threads is different: it's for splitting CPU-heavy work inside one process, not for scaling request handling. Stateless servers scale this way easily; in-memory sessions don't.
- After: One Node process uses one core for JavaScript, so to use more you run several processes. The built-in cluster module does this, as do PM2 or containers behind a load balancer. worker_threads is different: it splits CPU-heavy work inside one process.

## Event Loop, Thread Pool and Non-Blocking I/O (02-event-loop-and-thread-pool.md)

**What is the event loop in Node.js?**

- Before: The event loop is how Node runs callbacks without blocking. After your top-level code finishes, the loop repeatedly checks for work that is ready, such as expired timers, finished I/O and incoming connections, and runs the matching callbacks one at a time on the main thread. It is part of libuv. Callbacks never run in parallel with each other, so a slow callback delays everything behind it.
- After: The event loop is how Node runs callbacks without blocking. After your top-level code finishes, it keeps checking for work that is ready, like expired timers, finished I/O and incoming connections, and runs those callbacks one at a time. A slow callback delays everything behind it.

**What are the phases of the Node.js event loop?**

- Before: Each turn of the loop goes through these phases in order: timers (expired setTimeout and setInterval callbacks), pending callbacks (some deferred system callbacks), idle and prepare (internal), poll (retrieve new I/O events and run their callbacks), check (setImmediate callbacks), and close callbacks (like a socket's close event). Many guides simplify this to four phases by leaving out the internal ones.
- After: Each turn of the loop goes through these phases in order: timers (setTimeout and setInterval callbacks), pending callbacks, idle and prepare (internal), poll (new I/O events and their callbacks), check (setImmediate callbacks), and close callbacks. The three to remember are timers, poll and check.

**What does the poll phase do?**

- Before: Poll retrieves new I/O events and runs their callbacks, such as a finished file read or incoming data on a socket. If nothing is ready, it can wait there for I/O, but only until the next timer is due, and not at all if setImmediate callbacks are queued. This is where most application callbacks run, but not literally all of them, since timers and setImmediate run in their own phases.
- After: Poll retrieves new I/O events and runs their callbacks, such as a finished file read or incoming data on a socket. If nothing is ready, it can wait there for I/O, but only until the next timer is due. Timers and setImmediate callbacks run in their own phases.

**Does setTimeout(fn, 100) run fn after exactly 100 ms?**

- Before: No, 100 ms is the minimum delay. The callback runs in the timers phase of the first loop turn after the time has passed. If the loop is busy running other callbacks, it runs late. A timer that expires while the loop is in another phase waits until the loop comes back to the timers phase. That's why timers are unreliable for precise timing.
- After: No, 100 ms is the minimum delay. The callback runs in the timers phase once that time has passed, so if the loop is busy running other callbacks, it runs late. That's why timers are unreliable for precise timing.

**What's the difference between setImmediate and setTimeout(fn, 0)?**

- Before: setImmediate runs its callback in the check phase, right after the current poll phase. setTimeout(fn, 0) runs in the timers phase of a later loop turn, and Node treats 0 as 1 ms. From the main module their order is not guaranteed, because it depends on how fast the process starts. Inside an I/O callback, setImmediate always runs first, because the loop moves from poll to check before returning to timers.
- After: setImmediate runs its callback in the check phase, right after poll. setTimeout(fn, 0) runs in the timers phase of a later loop turn. From the main module their order isn't guaranteed. Inside an I/O callback, setImmediate always runs first.

**What is process.nextTick, and how does it differ from setImmediate?**

- Before: process.nextTick queues a callback to run as soon as the current operation finishes, before the event loop continues, even before promise callbacks. The names are misleading: setImmediate runs on the next loop turn in the check phase, while nextTick runs sooner, before the loop moves on. Use nextTick rarely, for example to emit an event after the caller has attached its listeners. setImmediate or a promise is usually the better choice.
- After: process.nextTick queues a callback to run as soon as the current operation finishes, before the event loop continues and even before promise callbacks. The names are misleading: setImmediate runs on the next loop turn, while nextTick runs sooner. Use nextTick rarely; setImmediate or a promise is usually the better choice.

**In what order do synchronous code, nextTick, promises, timers and setImmediate run?**

- Before: Synchronous code finishes first. Then the nextTick queue runs, then the promise microtask queue, and only after that the event loop continues with timers and setImmediate. For console.log('start'); setTimeout(() => console.log('timeout')); setImmediate(() => console.log('immediate')); Promise.resolve().then(() => console.log('promise')); process.nextTick(() => console.log('tick')); console.log('end'): start, end, tick, promise, then timeout and immediate in either order. In an ES module, promise callbacks run before nextTick.
- After: Synchronous code finishes first. Then the nextTick queue runs, then promise callbacks, and only after that timers and setImmediate. So console.log('start'), a setTimeout, a setImmediate, a promise .then, a nextTick and console.log('end') print: start, end, tick, promise, then timeout and immediate in either order.

**When do the nextTick queue and the microtask queue run?**

- Before: Not just once per phase. Since Node 11, Node drains the nextTick queue and then the promise microtask queue after each individual callback, and also when the main script finishes. So a promise callback queued inside a timer callback runs before the next timer callback, not after the whole timers phase. The nextTick queue is technically separate from the microtask queue and always goes first.
- After: After each callback finishes, Node runs the whole nextTick queue first, then the promise microtask queue. This also happens when the main script finishes. So a promise callback queued inside a timer callback runs before the next timer callback, not after the whole timers phase.

**Can process.nextTick starve the event loop?**

- Before: Yes. The nextTick queue is drained completely before the loop moves on, so a callback that keeps scheduling more nextTick callbacks, for example recursively, means timers and I/O never get a turn. Recursive promise chains can do the same to the microtask queue. If you need to repeat work without blocking I/O, use setImmediate, which lets the loop process I/O between iterations.
- After: Yes. The nextTick queue is emptied completely before the loop moves on, so a callback that keeps scheduling more nextTick callbacks means timers and I/O never get a turn. To repeat work without blocking I/O, use setImmediate instead.

**What is the libuv thread pool, and what runs on it?**

- Before: The thread pool is a set of worker threads in libuv that run operations the OS can't do asynchronously. It handles most fs operations, dns.lookup, and CPU-heavy crypto and compression calls such as pbkdf2, scrypt, randomBytes and zlib. A worker runs the task off the main thread, and when it finishes the callback is queued back on the event loop. Your JavaScript still runs on one thread.
- After: It's a set of worker threads in libuv that run operations the OS can't do asynchronously, like file system calls, dns.lookup, and some crypto and compression. When a task finishes, its callback is queued back on the event loop. Your JavaScript still runs on one thread.

**Which operations use the thread pool and which don't?**

- Before: Network I/O such as TCP, HTTP and most sockets does not use the pool. The OS notifies Node when sockets are ready, through epoll, kqueue or IOCP, so thousands of connections cost no threads. Timers don't use it either. The pool is for file system calls, dns.lookup, and some crypto and zlib functions. That's why 5 simultaneous pbkdf2 calls can take longer than 4, while 5 HTTP requests don't queue.
- After: Network I/O like HTTP does not use the pool, because the OS tells Node when sockets are ready. The pool is for file system calls, dns.lookup, and some crypto and zlib functions. So many simultaneous pbkdf2 calls can queue up, while many HTTP requests don't.

**What's the difference between the event loop and the thread pool?**

- Before: The event loop is the single thread that runs your JavaScript callbacks and decides what runs next. The thread pool is a group of extra native threads that run slow operations in the background. The pool never runs your callbacks: when its work is done, the result goes back to the event loop and the callback runs on the main thread. Light, fast callbacks belong in the loop; heavy native work gets offloaded.
- After: The event loop is the single thread that runs your JavaScript callbacks. The thread pool is a group of extra threads that run slow native operations in the background. When the pool finishes, the callback still runs on the main thread.

**How do you avoid blocking the event loop?**

- Before: Keep every callback short. Avoid synchronous APIs like readFileSync, pbkdf2Sync or zlib.gzipSync inside handlers. Don't run long loops, heavy computation or deeply nested loops on request data. Be careful with JSON.parse or JSON.stringify on very large objects. Avoid regular expressions with nested quantifiers that can backtrack catastrophically (ReDoS). Break large work into chunks, or move it to worker threads or another process.
- After: Keep every callback short. Avoid synchronous APIs like readFileSync or pbkdf2Sync inside handlers. Don't run long loops or heavy computation on request data, and be careful with JSON.parse on very large objects. Break large work into chunks, or move it to worker threads or another process.

**When does a Node.js process exit?**

- Before: When the event loop has nothing left to wait for: no pending timers, I/O operations, open servers or sockets, and no scheduled callbacks. One full cycle of the loop is sometimes called a tick. A listening server keeps the process alive. A timer you don't want to keep it alive can call unref(). process.exit() ends the process immediately, without waiting for pending work.
- After: When the event loop has nothing left to wait for: no pending timers, I/O, open servers or sockets. A listening server keeps the process alive. process.exit() ends the process immediately, without waiting for pending work.

**How is Node's event loop different from the browser's?**

- Before: The idea is the same: one thread, a callback queue, and microtasks running after the call stack empties. In Node, libuv implements the loop with phases such as timers, poll and check, and it adds APIs the browser lacks: setImmediate and process.nextTick. The browser's loop is defined by the HTML spec and also schedules rendering and user events. Node has no rendering step.
- After: The idea is the same: one thread, a callback queue, and microtasks. In Node, libuv implements the loop with phases like timers, poll and check, and adds setImmediate and process.nextTick. The browser's loop also handles rendering and user events.

## Events, Streams and the http Module (03-events-streams-and-http.md)

**What is an EventEmitter, and what pattern does it implement?**

- Before: EventEmitter, from the events module, lets an object emit named events and lets other code register listeners for them. It implements the observer pattern: the emitter (the subject) doesn't know who listens, and any number of listeners can react to one event. That decouples the code that produces an event from the code that handles it. Much of Node is built on it, including streams and the http server.
- After: EventEmitter, from the events module, lets an object emit named events and lets other code register listeners for them. It's the observer pattern: the emitter doesn't know who listens. Much of Node is built on it, including streams and the http server.

**How do you create and use an EventEmitter?**

- Before: Create an instance, register listeners with on, and trigger them with emit. Extra arguments to emit are passed to the listeners. const EventEmitter = require('events'); const emitter = new EventEmitter(); emitter.on('order', (id) => console.log('Order', id)); emitter.emit('order', 42). Use once for a listener that should run a single time, and off or removeListener to remove one.
- After: Create an instance, register listeners with on, and trigger them with emit. const emitter = new EventEmitter(); emitter.on('order', (id) => console.log('Order', id)); emitter.emit('order', 42). Use once for a listener that should run a single time.

**How do you build your own class that emits events?**

- Before: Extend EventEmitter and call super() in the constructor. class OrderService extends EventEmitter { create(order) { this.emit('created', order); } } Then callers subscribe with service.on('created', handler). This keeps the service independent of what happens afterwards, such as sending an email or updating a log. The http server, streams and many other Node objects work exactly this way.
- After: Extend EventEmitter and call this.emit inside your methods. class OrderService extends EventEmitter { create(order) { this.emit('created', order); } } Callers subscribe with service.on('created', handler). The service stays independent of what happens afterwards, like sending an email.

**What should you know about how EventEmitter behaves?**

- Before: Listeners run synchronously, in the order they were registered, when emit is called. If an error event is emitted and no listener is registered for it, Node throws and can crash the process, so always attach an error handler to emitters like streams and sockets. Adding more than 10 listeners for one event prints a possible memory leak warning, usually a sign that listeners are being added repeatedly and never removed.
- After: Listeners run synchronously, in the order they were registered, when emit is called. If an error event is emitted and nothing listens for it, Node throws and can crash the process, so attach an error handler to streams and sockets.

**How do you create a basic HTTP server with Node's http module?**

- Before: Call http.createServer with a request handler, then listen on a port. const server = http.createServer((req, res) => { res.writeHead(200, { 'Content-Type': 'text/plain' }); res.end('Hello'); }); server.listen(3000, () => console.log('Listening')). The handler gets req, which describes the incoming request, and res, which you use to send the response. The callback to listen runs once the server is ready for connections.
- After: Call http.createServer with a request handler, then listen on a port. const server = http.createServer((req, res) => { res.writeHead(200, { 'Content-Type': 'text/plain' }); res.end('Hello'); }); server.listen(3000). The handler gets req for the incoming request and res for sending the response.

**Why does the server emit a request event, and how do you listen to it?**

- Before: The http server object extends EventEmitter. The function you pass to createServer is just a listener for its request event. These are equivalent: http.createServer(handler) and const server = http.createServer(); server.on('request', handler). Because it's an emitter, you can attach several listeners, and you can also listen for events like close, connection and error.
- After: The http server is an EventEmitter, and the function you pass to createServer is just a listener for its request event. So http.createServer(handler) is the same as creating the server and calling server.on('request', handler).

**How would you do routing with the raw http module?**

- Before: Read req.method and the path from req.url and branch on them. Parse the URL with the WHATWG class: const url = new URL(req.url, 'http://localhost'); then use url.pathname and url.searchParams.get('id') for the query string. For example if (req.method === 'GET' && url.pathname === '/api/items') send JSON, else respond 404. The old url.parse is deprecated. This gets messy quickly, which is why frameworks like Express exist.
- After: Read req.method and the path from req.url, and branch on them. Parse the URL with new URL(req.url, 'http://localhost') to get url.pathname and url.searchParams. For example, if method is GET and the path is /api/items, send JSON, else respond 404. This gets messy fast, which is why Express exists.

**Why must you set the headers before sending the response body?**

- Before: An HTTP response is sent as the status line, then the headers, then the body. After Node starts writing the body, the headers have already gone out and can't change. Calling setHeader or writeHead after that throws ERR_HTTP_HEADERS_SENT. Set the status and headers first, then call res.write or res.end. This error also shows up in frameworks when a handler responds twice.
- After: An HTTP response is sent as status line, then headers, then body. Once Node starts writing the body, the headers have already gone out. Calling writeHead or setHeader after that throws ERR_HTTP_HEADERS_SENT, which also happens when a handler responds twice.

**How do you read a request body in a raw Node server?**

- Before: The request is a readable stream, so the body arrives in chunks. Collect them and join at the end: const chunks = []; req.on('data', (c) => chunks.push(c)); req.on('end', () => { const body = JSON.parse(Buffer.concat(chunks).toString()); }). Wrap JSON.parse in try/catch, because clients can send invalid JSON, and limit the size in real code. Frameworks do this for you with body parsers.
- After: The request is a readable stream, so the body arrives in chunks. Collect them and join at the end: const chunks = []; req.on('data', (c) => chunks.push(c)); req.on('end', () => { const body = JSON.parse(Buffer.concat(chunks).toString()); }). Wrap JSON.parse in try/catch. Frameworks do this for you.

**What are streams in Node.js, and what problem do they solve?**

- Before: Streams process data piece by piece instead of loading it all into memory first. Reading a 2 GB file with readFile needs 2 GB of memory and delays the first byte; a stream reads small chunks, uses little memory and can start sending immediately. They suit large files, video, network traffic and any data that arrives over time. Streams are EventEmitters.
- After: Streams process data piece by piece instead of loading it all into memory first. Reading a 2 GB file with readFile needs 2 GB of memory, while a stream uses little memory and can start sending immediately. They suit large files and network traffic.

**What are the four types of streams?**

- Before: Readable streams produce data you consume, like fs.createReadStream or an incoming HTTP request. Writable streams accept data, like fs.createWriteStream or an HTTP response. Duplex streams are both and independent, like a TCP socket. Transform streams are duplex streams that change data as it passes through, like zlib.createGzip. The http request on a server is readable and the response is writable.
- After: Readable streams produce data, like fs.createReadStream. Writable streams accept data, like fs.createWriteStream or an HTTP response. Duplex streams are both, like a TCP socket. Transform streams change data as it passes through, like zlib.createGzip.

**How do you consume a readable stream?**

- Before: You can listen to events: data for each chunk, end when no more data is coming, and error for failures. A cleaner modern way is async iteration: for await (const chunk of stream) { process(chunk); }, which also handles backpressure and errors with try/catch. Adding a data listener switches the stream into flowing mode. Chunks are Buffers unless you set an encoding.
- After: Listen to events: data for each chunk, end when no more data is coming, and error for failures. A cleaner modern way is async iteration: for await (const chunk of stream) { process(chunk); }, with try/catch for errors. Chunks are Buffers unless you set an encoding.

**What is backpressure in streams?**

- Before: Backpressure is what happens when a readable stream produces data faster than the writable side can handle, such as reading a fast disk and writing to a slow network client. Without control, the unsent data piles up in memory. Streams solve it by signaling: write returns false when the internal buffer is over its highWaterMark, and the source should pause until the writable emits drain.
- After: Backpressure is when a readable stream produces data faster than the writable side can handle, like reading a fast disk and writing to a slow client. Without control, the unsent data piles up in memory. Streams signal it: write returns false, and the source pauses until the writable emits drain.

**What does pipe do, and why is it better than handling data events manually?**

- Before: readable.pipe(writable) connects two streams and handles backpressure for you: it pauses the source when the destination's buffer is full and resumes it on drain. The manual version, writing every data chunk yourself, ignores backpressure unless you add the pause and drain logic, and can use unbounded memory. To serve a big file: fs.createReadStream('video.mp4').pipe(res).
- After: readable.pipe(writable) connects two streams and handles backpressure for you, pausing the source when the destination is full. Writing every data chunk yourself ignores backpressure and can use unbounded memory. To serve a big file: fs.createReadStream('video.mp4').pipe(res).

**What's the difference between pipe and stream.pipeline?**

- Before: pipe handles backpressure but not errors: if one stream fails, the others stay open, which leaks file descriptors and can leave a request hanging. pipeline, from stream or stream/promises, forwards errors, destroys all the streams on failure and tells you when everything is done. Prefer it: await pipeline(fs.createReadStream('a.txt'), zlib.createGzip(), fs.createWriteStream('a.txt.gz')) inside try/catch.
- After: pipe handles backpressure but not errors: if one stream fails, the others stay open and can leak resources. pipeline forwards errors, cleans up all the streams, and tells you when it's done. Prefer it: await pipeline(fs.createReadStream('a.txt'), zlib.createGzip(), fs.createWriteStream('a.txt.gz')).

**How would you send a large file to a client with Node?**

- Before: Stream it instead of reading it into memory. Create a read stream, handle its error event, set the headers, and pipe it to the response: const stream = fs.createReadStream(path); stream.on('error', () => { res.statusCode = 500; res.end('Error'); }); stream.pipe(res). Memory use stays flat no matter the file size, and the client starts receiving data immediately. With readFile, memory grows with the file and every concurrent download adds to it.
- After: Stream it instead of reading it into memory. Create a read stream, handle its error event, and pipe it to the response: const stream = fs.createReadStream(path); stream.on('error', () => { res.statusCode = 500; res.end('Error'); }); stream.pipe(res). Memory stays flat whatever the file size.

## Node Modules and npm Packages (04-modules-and-npm.md)

**What's the difference between exports and module.exports?**

- Before: exports is just a variable that starts out pointing to the same object as module.exports. What require returns is always module.exports. Use exports.add = fn to attach several named values. Use module.exports = X to export one thing, like a class or function. If you assign exports = something, you only change the local variable and the export stays an empty object.
- After: exports starts out pointing to the same object as module.exports, but require always returns module.exports. Use exports.add = fn to add named values, or module.exports = X to export one thing. If you assign exports = something, the export stays an empty object.

**When would you use module.exports instead of exports?**

- Before: Use module.exports when the module exports a single value: a class, a function, a router or a configuration object, for example module.exports = class Calculator {}. Use exports.name = value, or assign several properties on module.exports, for a group of named helpers. Callers then pick them with destructuring: const { add, subtract } = require('./math').
- After: Use module.exports when the module exports a single value, like a class, function or router: module.exports = class Calculator {}. Use exports.name = value for a group of named helpers, which callers pick with destructuring: const { add } = require('./math').

**How does Node's module cache work, and what does it mean in practice?**

- Before: After the first require of a file, Node caches the module.exports object in require.cache. Later requires of the same file return the cached object without running the file again. So top-level code runs once, and every importer shares one instance. That makes a module a simple singleton, handy for a database connection, but state in it is shared by all importers, which can surprise tests.
- After: After the first require of a file, Node caches its module.exports. Later requires return the cached object without running the file again. So top-level code runs once and every importer shares one instance, which makes a module a simple singleton, handy for a database connection.

**How does Node find the module you require?**

- Before: Core modules like fs are matched first, especially with the node: prefix. A path starting with ./ or ../ is resolved relative to the current file, trying exact filename, then .js, .json and .node extensions, then a folder's index.js or its package.json main field. A bare name like express is searched in node_modules folders in the current directory and then each parent directory.
- After: Core modules like fs are matched first. A path starting with ./ or ../ is resolved relative to the current file, trying the exact name, then .js and .json extensions, then a folder's index.js. A bare name like express is searched in node_modules folders in the current directory and then each parent directory.

**What happens with circular dependencies in CommonJS?**

- Before: If a requires b and b requires a, b receives the partially filled exports of a, containing only what a had exported before it called require. Node doesn't throw, so you get undefined functions that fail later. Avoid it by splitting shared code into a third module, or by requiring lazily inside the function that needs it. Assigning module.exports = ... late makes the problem worse, as b keeps the old object.
- After: If a requires b and b requires a, b gets a's partially filled exports: only what a had exported before it called require. Node doesn't throw, so you get undefined values that fail later. Avoid it by moving shared code into a third module.

**How do you use ES modules in Node.js?**

- Before: Use import and export syntax in files that Node treats as ES modules: either set "type": "module" in package.json, or name the files .mjs. Relative imports need the full file extension, like import { add } from './math.js'. Core modules work as import fs from 'node:fs'. Top-level await is allowed. Use .cjs for the files that must stay CommonJS in a module project.
- After: Use import and export syntax in files Node treats as ES modules: set "type": "module" in package.json, or name the files .mjs. Relative imports need the full file extension, like import { add } from './math.js'. Core modules work as import fs from 'node:fs'. Top-level await is allowed.

**What practical differences do you hit when switching from CommonJS to ES modules in Node?**

- Before: There is no require, module.exports, __filename or __dirname in ES modules. Use import.meta.url, or import.meta.dirname and import.meta.filename on recent Node versions, and path.dirname(fileURLToPath(import.meta.url)) on older ones. Imports are static and hoisted, relative paths need extensions, and the code is always in strict mode. Top-level await works. Importing JSON needs an import attribute: with { type: 'json' }.
- After: There is no require, module.exports, __filename or __dirname in ES modules; use import.meta.url instead. Imports are static, relative paths need file extensions, and the code is always in strict mode. Top-level await works.

**Can CommonJS and ES modules import each other?**

- Before: An ES module can import a CommonJS module, getting module.exports as the default export. The other way is harder, because ES modules load asynchronously. A CommonJS file can use dynamic import('./x.mjs'), which returns a promise. Recent Node versions (22.12 and later) also let require load ES modules that have no top-level await. Mixing is a common source of errors like ERR_REQUIRE_ESM, so pick one system per project when you can.
- After: An ES module can import a CommonJS module, getting module.exports as the default export. A CommonJS file can't use import syntax, but it can use dynamic import('./x.mjs'), which returns a promise. Mixing the two causes errors like ERR_REQUIRE_ESM, so pick one system per project when you can.

**How do you read a JSON file in Node, and why not always use require?**

- Before: In CommonJS, require('./data.json') parses the file and returns the object. It's synchronous and cached, so changes to the file aren't picked up and every caller shares the same object. For data that changes at runtime, read it with fs.promises.readFile and JSON.parse the text. In ES modules, use an import attribute, or readFile, since a plain import of JSON isn't supported.
- After: In CommonJS, require('./data.json') parses the file and returns the object. It's synchronous and cached, so changes to the file aren't picked up. For data that changes at runtime, read it with fs.promises.readFile and JSON.parse the text.

**What are npm and package.json for?**

- Before: npm is Node's package manager: a command-line tool and a public registry of packages. package.json is the project's manifest. It holds the name, version, scripts, entry point, Node version requirements and the list of dependencies with version ranges. npm init creates one (npm init -y accepts the defaults). Anyone can clone the project and run npm install to rebuild the exact environment.
- After: npm is Node's package manager: a command-line tool and a public registry of packages. package.json is the project's manifest, holding its name, scripts and dependencies with version ranges. Anyone can clone the project and run npm install to rebuild it.

**What's the difference between dependencies and devDependencies?**

- Before: dependencies are packages the app needs at runtime in production, like express or mongoose. devDependencies are only needed while developing or building, like eslint, a test runner or TypeScript, and you add them with npm install -D. Production installs can skip them with npm install --omit=dev, which keeps deployments smaller and reduces attack surface. peerDependencies are for libraries that expect the host project to provide a package, like a React plugin requiring react.
- After: dependencies are packages the app needs at runtime in production, like express. devDependencies are only needed while developing or building, like eslint, a test runner or TypeScript, and you add them with npm install -D. Production installs can skip them with npm install --omit=dev, which keeps deployments smaller.

**How do you install, update and remove packages?**

- Before: npm install express adds a runtime dependency; npm install eslint --save-dev, or -D, adds a dev dependency. npm install with no name installs everything listed in package.json. npm uninstall express removes it and updates both files. npm outdated shows packages with newer versions. npm update upgrades them within the ranges allowed by package.json; to cross a range, install the specific version, like npm install express@latest.
- After: npm install express adds a runtime dependency, and npm install -D eslint adds a dev dependency. npm install with no name installs everything in package.json. npm uninstall express removes a package, and npm update upgrades within the allowed version ranges.

**What's the difference between a local and a global install?**

- Before: A local install puts the package in the project's node_modules, records it in package.json, and each project can use its own version. A global install (npm install -g) puts it on your machine's path for use in any project. Prefer local for anything a project depends on, so teammates and CI get the same version. To run a local tool, use an npm script or npx, like npx eslint.
- After: A local install goes in the project's node_modules and is recorded in package.json, so each project has its own version. A global install (npm install -g) is available everywhere on your machine. Prefer local for project dependencies so teammates and CI get the same version.

**What is semantic versioning?**

- Before: Semantic versioning uses three numbers, major.minor.patch, such as 4.18.2. A patch release only fixes bugs. A minor release adds features without breaking existing ones. A major release may include breaking changes, so upgrading it can require code changes. It's a convention package authors follow, not something enforced, which is why you still read changelogs for major upgrades. Teams often tag each release in Git with its version, like v4.18.2.
- After: Semantic versioning uses three numbers, major.minor.patch, such as 4.18.2. A patch fixes bugs, a minor adds features without breaking anything, and a major may include breaking changes. It's a convention, so still read the changelog for major upgrades.

**What do ^ and ~ mean in a dependency version?**

- Before: They set which updates npm may install. ^1.3.4 allows minor and patch updates, anything from 1.3.4 up to but not including 2.0.0. ~1.3.4 allows only patch updates, up to but not including 1.4.0. An exact version like 1.3.4 allows nothing, and * accepts any version, which is risky. Gotcha: for 0.x versions, ^0.2.3 only allows patch updates, since in 0.x a minor bump may break things.
- After: They set which updates npm may install. ^1.3.4 allows minor and patch updates, anything from 1.3.4 up to but not including 2.0.0. ~1.3.4 allows only patch updates, up to but not including 1.4.0. An exact version like 1.3.4 allows no updates.

**What is package-lock.json, and should you commit it?**

- Before: package-lock.json records the exact version of every installed package, including dependencies of dependencies, plus their integrity hashes. package.json only has ranges, so without the lock file two installs on different days can get different versions. Commit it for applications so every developer, CI run and server gets identical dependencies. You generally don't commit node_modules, because it's rebuilt from these two files and is large.
- After: package-lock.json records the exact version of every installed package, including dependencies of dependencies. package.json only has ranges, so without it two installs can get different versions. Commit it so every developer, CI run and server gets identical dependencies.

**What's the difference between npm install and npm ci?**

- Before: npm install resolves package.json, can update the lock file, and reuses an existing node_modules. npm ci installs exactly what the lock file says, deletes node_modules first, and fails if package.json and the lock file disagree. That makes it faster and reproducible, so use npm ci in CI pipelines and production builds, and npm install when you add or change dependencies.
- After: npm install can update the lock file and reuses an existing node_modules. npm ci deletes node_modules and installs exactly what the lock file says, failing if it doesn't match package.json. Use npm ci in CI and production builds, and npm install when changing dependencies.

**What are npm scripts, and how do you run them?**

- Before: The scripts field in package.json maps names to shell commands, like "dev": "node --watch server.js". Run them with npm run dev. start and test are special and can be run as npm start and npm test. While a script runs, node_modules/.bin is on the path, so locally installed tools like eslint work without npx or a global install. Scripts give the team one shared set of commands.
- After: The scripts field in package.json maps names to shell commands, like "dev": "node --watch server.js". Run them with npm run dev; start and test also work as npm start and npm test. Locally installed tools like eslint work in scripts without npx.

**How does pnpm differ from npm, and why might a team pick it?**

- Before: Both install from the npm registry and read package.json, but pnpm keeps one copy of each package version in a global store and links it into projects. That saves disk space and makes installs faster. It also builds a strict node_modules, so your code can't import a package it never declared. npm ships with Node and is the default, while pnpm is popular in monorepos. The lock file is pnpm-lock.yaml instead of package-lock.json.
- After: Both install from the npm registry and read package.json, but pnpm keeps one copy of each package version in a global store and links it into projects. That saves disk space and speeds up installs. npm ships with Node and is the default, while pnpm is popular in monorepos.

**How do you keep a Node project's dependencies safe?**

- Before: Run npm audit to check installed packages against known vulnerabilities, and fix with npm audit fix or by upgrading. Commit the lock file and use npm ci in CI, so builds can't silently pick up a new, compromised version. Add dependencies carefully: check a package's maintenance and popularity, since every dependency and its own dependencies run with full access to your process. Keep secrets out of the repo.
- After: Run npm audit to check for known vulnerabilities, and fix with npm audit fix or by upgrading. Commit the lock file and use npm ci in CI. Add dependencies carefully, since every package runs with full access to your process.

## Environment Variables, Debugging and Process Errors (05-config-debugging-and-process-errors.md)

**What are environment variables, and how do you use them in Node?**

- Before: Environment variables are key-value settings supplied by the operating system when a process starts, used to keep configuration and secrets, like database URLs, API keys and the port, out of the code. In Node, they're on process.env, for example process.env.PORT. Values are always strings, so convert them yourself: Number(process.env.PORT), and be careful with 'false', which is a truthy string.
- After: Environment variables are key-value settings supplied by the operating system, used to keep configuration and secrets like database URLs and API keys out of the code. In Node they're on process.env, like process.env.PORT. Values are always strings, so convert them yourself, for example Number(process.env.PORT).

**What information and controls does the process object give you?**

- Before: process is a global object that represents the running program. Useful reads: process.argv (command-line arguments), process.env (environment variables), process.cwd() (current folder), process.pid and process.memoryUsage(). Useful controls: process.exitCode or process.exit(code) to end with a status, process.on('SIGTERM', fn) to shut down cleanly, and process.on('uncaughtException' or 'unhandledRejection', fn) to log fatal errors. Gotcha: process.exit() stops immediately and drops pending work, so prefer setting process.exitCode and letting the program finish.
- After: process is a global object that represents the running program. Useful reads: process.argv (command-line arguments), process.env (environment variables) and process.cwd() (current folder). Use process.exit(code) to end with a status, though it stops immediately and drops pending work.

**What is NODE_ENV, and what does it change?**

- Before: NODE_ENV is a convention for naming the environment, usually development, production or test. Node itself doesn't change behavior, but libraries do: Express caches views and gives less verbose errors in production, and many packages skip debug code. Your own code can branch on it, for example detailed error responses in development and generic ones in production. Set it in the process, as in NODE_ENV=production node app.js.
- After: NODE_ENV is a convention for naming the environment, usually development, production or test. Node itself doesn't change, but libraries do: Express caches views and gives less verbose errors in production. Set it like NODE_ENV=production node app.js.

**How do you load variables from a .env file?**

- Before: Use the dotenv package: require('dotenv').config() at the top of the entry file, or dotenv.config({ path: 'config.env' }) for another file name. It reads the file and copies the values into process.env, available from every module. Node 20.6 and later can do it natively, with node --env-file=.env app.js, or process.loadEnvFile() in code. Add .env to .gitignore and commit an .env.example without secrets.
- After: Use the dotenv package: require('dotenv').config() at the top of the entry file. It reads the file and copies the values into process.env, available from every module. Newer Node versions can do it natively with node --env-file=.env app.js. Add .env to .gitignore and commit an .env.example without secrets.

**What's the difference between a .env file and a config file, and how do you keep secrets safe?**

- Before: A .env file holds secrets and values that differ per machine, so it's never committed. A config file, like config.js, is committed and holds non-secret settings and defaults, usually reading values from process.env. Keep .env in .gitignore and commit a .env.example with fake values. In production, set variables in the host's settings or a secrets manager instead of uploading a file. Use different secrets for each environment, and rotate any that leak.
- After: A .env file holds secrets and per-machine values, so it's never committed. A config file like config.js is committed and holds non-secret settings, usually reading from process.env. Keep .env in .gitignore and commit an .env.example with fake values.

**How do you validate configuration at startup?**

- Before: Read every required variable once in a single config module and fail fast if one is missing or malformed, instead of failing later in a request. For example check that DATABASE_URL exists and PORT is a number, and throw an error that names the variable. Libraries like zod or envalid do this. Then the rest of the code imports the config object, not process.env, so types and defaults live in one place.
- After: Read every required variable once in a single config module and fail fast if one is missing or invalid, instead of failing later in a request. For example, check that DATABASE_URL exists and PORT is a number. Then the rest of the code imports the config object, not process.env.

**How do you debug a Node.js application?**

- Before: Start it with the inspector: node --inspect server.js, or --inspect-brk to pause on the first line. Then attach Chrome DevTools through chrome://inspect, or use the VS Code debugger, which can launch and attach directly. You can set breakpoints, step over, into and out of calls, inspect variables and the scope panel, and evaluate expressions in the console. The old ndb tool is unmaintained. console.log is fine for quick checks, but breakpoints show the real state.
- After: Start it with the inspector: node --inspect server.js, or --inspect-brk to pause on the first line. Then attach Chrome DevTools through chrome://inspect, or use the VS Code debugger. You can set breakpoints, step through code, inspect variables and evaluate expressions. console.log is fine for quick checks, but breakpoints show the real state.

**What is an unhandled promise rejection, and what does Node do about it?**

- Before: It's a rejected promise with no catch handler or await in try/catch anywhere. Since Node 15 the default behavior is to throw it as an uncaught exception, which crashes the process with a non-zero exit code. Older versions only printed a warning. You can observe them with process.on('unhandledRejection', handler), but the real fix is handling errors at the source, and always awaiting or catching promises.
- After: It's a rejected promise with no catch handler and no await inside try/catch. Since Node 15, it's thrown as an uncaught exception, which crashes the process. The real fix is handling errors at the source by always awaiting or catching promises.

**How do you handle unhandledRejection and uncaughtException globally, and should you keep running?**

- Before: Register process.on('unhandledRejection', (err) => { log(err); shutdown(); }) and process.on('uncaughtException', ...) as a last resort for logging. Don't continue as if nothing happened: after an uncaught error the app's state is unknown, such as half-finished operations or leaked resources. Log it, close the server gracefully, then exit with process.exit(1) and let a process manager like PM2, systemd or Kubernetes restart it.
- After: Register process.on handlers as a last resort for logging. Don't keep running as if nothing happened, because after an uncaught error the app's state is unknown. Log it, close the server gracefully, then exit with process.exit(1) and let a process manager like PM2 restart it.

**What is the difference between unhandledRejection and uncaughtException?**

- Before: unhandledRejection fires when a promise is rejected and nothing handles it, for example a forgotten await or catch in async code. uncaughtException fires when a synchronous error is thrown and nothing catches it, for example inside a callback or timer. Since Node 15, the default for the first is to raise the second, so both end up crashing the process unless you handle them. Both handlers are for logging and cleanup, not for recovery.
- After: unhandledRejection fires when a promise is rejected and nothing handles it, like a forgotten await or catch. uncaughtException fires when a synchronous error is thrown and nothing catches it. Both are for logging and cleanup, not for recovery.

**How do you shut down a Node server gracefully?**

- Before: Listen for SIGTERM and SIGINT, which orchestrators and Ctrl+C send. In the handler, call server.close() to stop accepting new connections and let in-flight requests finish, close database connections, then call process.exit(0). Add a timeout that forces exit if requests don't finish. This avoids dropped requests and corrupted writes during deploys, and applies after fatal errors too, with exit code 1.
- After: Listen for SIGTERM and SIGINT, which orchestrators and Ctrl+C send. In the handler, call server.close() to stop accepting new connections and let in-flight requests finish, close database connections, then exit. This avoids dropped requests during deploys.

**What does the crypto module provide, and how do you generate a secure random token?**

- Before: crypto is Node's wrapper around OpenSSL: random bytes, hashes (createHash), HMACs, password key derivation (scrypt, pbkdf2), encryption and timingSafeEqual for comparing secrets. For a random token, such as a password reset token: crypto.randomBytes(32).toString('hex'). Store only a hash of it, like createHash('sha256').update(token).digest('hex'), so a leaked database doesn't leak working tokens. crypto.randomUUID() gives a random UUID.
- After: crypto is Node's built-in module for random bytes, hashes, password hashing (scrypt, pbkdf2), encryption and more. For a random token, such as a password reset token: crypto.randomBytes(32).toString('hex'). Store only a hash of it, like createHash('sha256').update(token).digest('hex'), so a leaked database doesn't leak working tokens.

**Why use crypto.randomBytes instead of Math.random for tokens?**

- Before: Math.random is a fast, predictable pseudo-random generator not designed for security, and its output can be guessed from earlier values. crypto.randomBytes and crypto.randomUUID use the operating system's cryptographically secure source, so tokens, session IDs and reset links can't be predicted. Use Math.random only for non-security things like shuffling a UI list.
- After: Math.random is a fast, predictable generator that isn't designed for security. crypto.randomBytes and crypto.randomUUID use a cryptographically secure source, so tokens and session IDs can't be guessed. Use Math.random only for non-security things like shuffling a list.

## Backend Practices: Threads, Caching and Deployment (06-backend-practices-caching-and-deployment.md)

**What's the difference between a process and a thread, and where does Node fit?**

- Before: A process is a running program with its own memory, managed by the operating system. A thread is a unit of execution inside a process, and threads in the same process share its memory. Sharing makes communication easy but can corrupt data if two threads change it at once. Node runs your JavaScript on one main thread. For CPU-heavy work you can start worker threads, which run inside the same process, or child processes, which are fully separate programs.
- After: A process is a running program with its own memory. A thread runs inside a process and shares its memory with other threads. Node runs your JavaScript on one main thread, and for CPU-heavy work you can start worker threads or child processes.

**What is caching, and why would a backend use it?**

- Before: Caching stores the result of slow or repeated work, like a database query or an API call, so later requests can reuse it. It makes responses faster and takes load off the database. The trade-off is stale data, because the cached copy can fall behind the real data. Caches exist at many levels: the browser, a CDN, and server-side stores like Redis or plain memory.
- After: Caching stores the result of slow or repeated work, like a database query, so later requests can reuse it. It makes responses faster and takes load off the database. The trade-off is stale data, because the cached copy can fall behind. Common stores are Redis, memory and CDNs.

**What's the difference between cache-aside and write-through caching?**

- Before: In cache-aside, the app checks the cache first. On a miss it reads the database, then saves the result in the cache for next time. It's the most common pattern and works well with Redis for query results. In write-through, every write goes to both the cache and the database, so the cache stays fresh, at the cost of slower writes and caching data that may never be read. With cache-aside you must also remove or update the cached entry when the data changes.
- After: In cache-aside, the app checks the cache first. On a miss it reads the database and saves the result in the cache. In write-through, every write goes to both the cache and the database, so the cache stays fresh but writes are slower. Cache-aside is the most common.

**How would you design a basic signup and login flow?**

- Before: Signup: validate the input, check the email isn't taken, hash the password with bcrypt or Argon2, save the user, and return 201 without ever returning the hash. Login: find the user by email, compare the password with the stored hash, and on success issue a session cookie or a JWT. Return the same vague "invalid credentials" message for an unknown email and a wrong password, so attackers can't tell which emails exist. Protect routes with auth middleware, serve everything over HTTPS, and rate-limit the login route.
- After: Signup: validate the input, hash the password with bcrypt, save the user, and never return the hash. Login: find the user by email, compare the password with the hash, and issue a session cookie or a JWT. Give the same vague error for a wrong email or password, and use HTTPS.

**How would you build a feature end to end, from a database table to a React component?**

- Before: I'd work from the bottom up. First create the table or model and its migration. Then add an API route with input validation and a handler that queries it, and test it with Postman or curl. On the frontend, write a function that calls the endpoint with fetch and handles loading and error states, store the result in state or a data-fetching hook, and render it in a component. Finally, try the whole path in the browser, including empty and error cases.
- After: Work from the bottom up. Create the table and migration, then an API route with validation, and test it with curl or Postman. On the frontend, call the endpoint with fetch, handle loading and error states, and render the result in a component. Then try the whole path in the browser.

## Async Patterns in Node Services (07-async-patterns-in-node-services.md)

**How do you use async and await with callback-based APIs like fs.readFile?**

- Before: For the file system, import the promise version: import { readFile } from 'node:fs/promises'; const text = await readFile('data.txt', 'utf8'). For any other legacy error-first callback function, wrap it with util.promisify: const query = promisify(legacyDb.query).bind(legacyDb). The promise rejects with the callback's error, so try/catch works. promisify only works when the callback is the last argument and takes (err, result), and methods need bind to keep this. Other core modules also have promise versions, like dns/promises and timers/promises.
- After: For the file system, import the promise version: import { readFile } from 'node:fs/promises'; const text = await readFile('data.txt', 'utf8'). For other legacy error-first callback functions, wrap them with util.promisify: const query = promisify(legacyDb.query).bind(legacyDb). The promise rejects with the callback's error, so try/catch works.

**The condition if (isAllowed(user)) always passes because isAllowed is async. What's wrong?**

- Before: An async function always returns a Promise, and a Promise object is truthy no matter what it later resolves to, so the check passes every time. In permission code that lets everyone through. Fix it by awaiting inside an async function: if (await isAllowed(user)). ESLint's no-misused-promises rule catches this mistake, and TypeScript can warn that the condition is always true.
- After: An async function always returns a Promise, and a Promise object is truthy whatever it later resolves to, so the check always passes. In permission code that lets everyone through. Fix it with if (await isAllowed(user)). ESLint's no-misused-promises rule catches this.

**A saveUser function calls database.save(user) inside braces but returns undefined. How do you fix it?**

- Before: With braces, an arrow function or normal function only returns what you explicitly return, so the Promise from database.save is dropped. Callers who await saveUser() continue immediately without waiting, and any failure becomes an unhandled rejection that crashes the process on Node 15 and later. Fix it by writing return database.save(user), or by making the function async and using await database.save(user). Without braces, an arrow function returns its expression implicitly, which is why this bug hides.
- After: With braces, a function only returns what you explicitly return, so the Promise from database.save is dropped. Callers who await saveUser() don't actually wait, and a failure becomes an unhandled rejection. Fix it with return database.save(user), or make the function async and await it.

**When can you use Promise.all in a service, and when can't you?**

- Before: Use it for independent calls. If getUser(id) and getOrders(id) don't need each other's results, const [user, orders] = await Promise.all([getUser(id), getOrders(id)]) takes as long as the slower call instead of the sum of both. Don't use it for dependent steps. If chargePayment needs the id from createOrder, you must await createOrder first and pass its result in: const order = await createOrder(data); await chargePayment(order.id). Running them together would start the payment before the id exists.
- After: Use it for independent calls: const [user, orders] = await Promise.all([getUser(id), getOrders(id)]) takes as long as the slower call, not both added up. Don't use it for dependent steps. If chargePayment needs the id from createOrder, await createOrder first.

**Promise.all rejects while a route loads several required records. How should the route handle it?**

- Before: If every record is required, failing fast is correct. Catch the error, send no partial data, and respond with the right status through next(err): 404 for a missing record, 502 for a failed upstream service, 500 for our own bug. Gotcha: Promise.all rejects on the first failure but doesn't cancel the other calls. They keep running and their results are ignored, so use an AbortController if cancelling matters.
- After: If every record is required, failing fast is correct. Catch the error, send no partial data, and pass it to next(err) so the right status goes out: 404 for a missing record, 502 for a failed upstream service, 500 for our own bug.

**A dashboard can still render when one of five optional data sources fails. How do you collect the results?**

- Before: Use Promise.allSettled. It waits for every promise and returns an array of results, each either { status: 'fulfilled', value } or { status: 'rejected', reason }, so one failure doesn't hide the others. Then filter: const ok = results.filter(r => r.status === 'fulfilled').map(r => r.value). Log the rejected ones and tell the client which sections are missing, for example with a warnings field. Keep Promise.all for data the response can't be correct without.
- After: Use Promise.allSettled. It waits for every promise and returns { status: 'fulfilled', value } or { status: 'rejected', reason } for each, so one failure doesn't hide the others. Show the successful sections, log the rejected ones, and keep Promise.all for data the response can't do without.

**An external API returns 200 and valid JSON, but a required user id is missing. What should your service do?**

- Before: Don't trust it. A 200 only means the request worked, not that the data has the shape you expect. Validate the response against a schema, for example with Zod, and if a required field is missing, throw an error. Treat it like an upstream failure: log the details and return a 502 to your client. Otherwise the bad data travels deeper and fails later as a confusing undefined error, or gets saved to your database.
- After: Don't trust it. A 200 only means the request worked, not that the data has the shape you expect. Validate the response against a schema, for example with Zod, and if a required field is missing, log it and return a 502 to your client. Otherwise bad data fails later or gets saved.

**How do you keep an external API failure from leaking internal details through your endpoint?**

- Before: Catch the error, log the full details on the server, and send the client a generic message with a suitable status: 502 for a bad upstream response, 503 or 504 if it's down or slow, 500 otherwise. Never forward the upstream response body, URLs, API keys or stack traces, because they reveal your infrastructure and secrets. In Express, throw a custom error and let one central error handler decide what the client sees.
- After: Catch the error, log the full details on the server, and send the client a generic message with a suitable status, like 502 for a bad upstream response. Never forward the upstream body, URLs, API keys or stack traces. In Express, let one central error handler decide what the client sees.

**A Node command exits with an unhandled rejection. How do you find the cause without hiding it globally?**

- Before: Read the stack trace and the rejection reason to see which promise had no handler. The usual causes are a missing await, a missing .catch(), or an async function called without handling its result (a floating promise). Fix it where the error starts: add await inside try/catch, or add .catch(). Don't add a global unhandledRejection handler to silence it, because that hides real bugs. A lint rule like no-floating-promises finds these before they run.
- After: Read the stack trace and rejection reason to find the promise with no handler. The usual causes are a missing await or .catch(). Fix it where the error starts, and don't add a global handler to silence it, because that hides real bugs.

