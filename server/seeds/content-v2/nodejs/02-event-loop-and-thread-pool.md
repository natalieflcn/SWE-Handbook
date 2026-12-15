# Set: Event Loop, Thread Pool and Non-Blocking I/O
Description: How the Node.js event loop works: its phases, nextTick and microtasks, setImmediate, the libuv thread pool, and how to avoid blocking the loop.

Q: What is the event loop in Node.js?
A: The event loop is how Node runs callbacks without blocking. After your top-level code finishes, it keeps checking for work that is ready, like expired timers, finished I/O and incoming connections, and runs those callbacks one at a time. A slow callback delays everything behind it.

Q: What are the phases of the Node.js event loop?
A: Each turn of the loop goes through these phases in order: timers (setTimeout and setInterval callbacks), pending callbacks, idle and prepare (internal), poll (new I/O events and their callbacks), check (setImmediate callbacks), and close callbacks. The three to remember are timers, poll and check.

Q: What does the poll phase do?
A: Poll retrieves new I/O events and runs their callbacks, such as a finished file read or incoming data on a socket. If nothing is ready, it can wait there for I/O, but only until the next timer is due. Timers and setImmediate callbacks run in their own phases.

Q: Does setTimeout(fn, 100) run fn after exactly 100 ms?
A: No, 100 ms is the minimum delay. The callback runs in the timers phase once that time has passed, so if the loop is busy running other callbacks, it runs late. That's why timers are unreliable for precise timing.

Q: What's the difference between setImmediate and setTimeout(fn, 0)?
A: setImmediate runs its callback in the check phase, right after poll. setTimeout(fn, 0) runs in the timers phase of a later loop turn. From the main module their order isn't guaranteed. Inside an I/O callback, setImmediate always runs first.

Q: What is process.nextTick, and how does it differ from setImmediate?
A: process.nextTick queues a callback to run as soon as the current operation finishes, before the event loop continues and even before promise callbacks. The names are misleading: setImmediate runs on the next loop turn, while nextTick runs sooner. Use nextTick rarely; setImmediate or a promise is usually the better choice.

Q: In what order do synchronous code, nextTick, promises, timers and setImmediate run?
A: Synchronous code finishes first. Then the nextTick queue runs, then promise callbacks, and only after that timers and setImmediate. So console.log('start'), a setTimeout, a setImmediate, a promise .then, a nextTick and console.log('end') print: start, end, tick, promise, then timeout and immediate in either order.

Q: When do the nextTick queue and the microtask queue run?
A: After each callback finishes, Node runs the whole nextTick queue first, then the promise microtask queue. This also happens when the main script finishes. So a promise callback queued inside a timer callback runs before the next timer callback, not after the whole timers phase.

Q: Can process.nextTick starve the event loop?
A: Yes. The nextTick queue is emptied completely before the loop moves on, so a callback that keeps scheduling more nextTick callbacks means timers and I/O never get a turn. To repeat work without blocking I/O, use setImmediate instead.

Q: What is the libuv thread pool, and what runs on it?
A: It's a set of worker threads in libuv that run operations the OS can't do asynchronously, like file system calls, dns.lookup, and some crypto and compression. When a task finishes, its callback is queued back on the event loop. Your JavaScript still runs on one thread.

Q: What is the default size of the thread pool, and how do you change it?
A: The default is 4 threads. Set the UV_THREADPOOL_SIZE environment variable before the process starts, for example UV_THREADPOOL_SIZE=8 node app.js. Changing it only helps if you have many concurrent pool tasks and enough CPU cores. With more than 4 simultaneous tasks, the extra ones wait in a queue.

Q: Which operations use the thread pool and which don't?
A: Network I/O like HTTP does not use the pool, because the OS tells Node when sockets are ready. The pool is for file system calls, dns.lookup, and some crypto and zlib functions. So many simultaneous pbkdf2 calls can queue up, while many HTTP requests don't.

Q: What's the difference between the event loop and the thread pool?
A: The event loop is the single thread that runs your JavaScript callbacks. The thread pool is a group of extra threads that run slow native operations in the background. When the pool finishes, the callback still runs on the main thread.

Q: How do you avoid blocking the event loop?
A: Keep every callback short. Avoid synchronous APIs like readFileSync or pbkdf2Sync inside handlers. Don't run long loops or heavy computation on request data, and be careful with JSON.parse on very large objects. Break large work into chunks, or move it to worker threads or another process.

Q: When does a Node.js process exit?
A: When the event loop has nothing left to wait for: no pending timers, I/O, open servers or sockets. A listening server keeps the process alive. process.exit() ends the process immediately, without waiting for pending work.

Q: How is Node's event loop different from the browser's?
A: The idea is the same: one thread, a callback queue, and microtasks. In Node, libuv implements the loop with phases like timers, poll and check, and adds setImmediate and process.nextTick. The browser's loop also handles rendering and user events.
