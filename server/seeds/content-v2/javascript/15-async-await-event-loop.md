# Set: async/await & the Event Loop
Description: Writing asynchronous code with async/await, handling errors, running promises in parallel with the Promise combinators, and how the event loop schedules tasks and microtasks.

Q: What do async and await do?
A: An async function always returns a promise. Inside it, await pauses that function until a promise settles, then gives you the value or throws the error. Only the async function pauses, not the whole program. It makes async code read like synchronous code.

Q: How do you handle errors with async/await?
A: Wrap the awaited calls in try/catch: a rejected promise makes await throw, so the catch block gets the error, and finally handles cleanup. If you catch an error only to log it, rethrow it so callers know the operation failed.

Q: How do you get the result of an async function from code that isn't async?
A: An async function returns a promise, so const data = getData() gives you a pending promise. Outside an async function, use then and catch: getData().then(data => ...). Or use top-level await in an ES module.

Q: What's wrong with awaiting several independent requests one after another?
A: Each await waits for the previous one, so three independent one-second requests take three seconds. Start them together with Promise.all([getA(), getB(), getC()], which takes about as long as the slowest. Only await in sequence when one request depends on the previous result.

Q: How do you run async operations one at a time in a loop?
A: Use await inside a for...of loop: for (const id of ids) { await save(id); }, so each iteration waits for the previous one. Don't use forEach for this, because it doesn't wait for async callbacks. For independent operations, use Promise.all(ids.map(save)).

Q: What does Promise.all do?
A: Promise.all takes an array of promises and returns a promise that fulfills with an array of their results, in the same order, once all have fulfilled. It rejects as soon as any one rejects. Use it when you need every result to continue.

Q: What's the difference between Promise.all, allSettled, race and any?
A: all fulfills when every promise fulfills and rejects on the first failure. allSettled waits for all of them and reports each success or failure, never rejecting. race settles as soon as the first promise settles. any fulfills with the first success and ignores failures.

Q: When would you use Promise.allSettled instead of Promise.all?
A: When the operations are independent and you want every result even if some fail. For example, loading several dashboard widgets: one failed request shouldn't stop the others from showing. allSettled tells you the outcome of each one.

Q: When would you use Promise.race?
A: The classic use is a timeout: race the real request against a promise that rejects after a few seconds, so if the request is too slow, the timeout wins. The losing request isn't cancelled, though. To actually cancel a fetch, use an AbortController.

Q: What is JavaScript's concurrency model?
A: JavaScript has a single thread and one call stack, and handles concurrency with the event loop. Slow work like timers and network requests is handed off to the browser. When it finishes, its callback waits in a queue, and the event loop runs it once the call stack is empty.

Q: What is the event loop?
A: The event loop decides what runs next. When the call stack is empty, it first runs all the promise callbacks (the microtask queue), then takes the next task, like a timer or event callback, and the cycle repeats.

Q: What's the difference between the task queue and the microtask queue?
A: The task queue holds callbacks from timers and DOM events. The microtask queue holds promise callbacks, including the code after an await. Microtasks have priority: the whole microtask queue runs before the next task, so a promise callback always runs before a setTimeout(fn, 0) callback.

Q: In what order does this log: console.log(1); setTimeout(() => console.log(2), 0); Promise.resolve().then(() => console.log(3)); console.log(4);
A: 1, 4, 3, 2. The synchronous logs run first, 1 then 4. Once the call stack is empty, the event loop runs the microtask queue, so the promise callback logs 3. Only then does it take the timer callback from the task queue and log 2, even though its delay was 0.

Q: What does setTimeout(fn, 0) do, and why isn't it immediate?
A: It schedules fn to run after the current synchronous code finishes and after any pending promise callbacks, so the code after it always runs first. The delay is a minimum, not a guarantee: if the call stack is busy, the callback waits.

Q: Why do long-running synchronous tasks freeze the page, and how do you avoid that?
A: The browser renders the page and handles clicks on the same thread that runs JavaScript. While a long loop or heavy calculation runs, nothing else can happen, so the page freezes. Move heavy work to a Web Worker, or split it into smaller chunks.

Q: What is a stack trace?
A: A stack trace is the list of function calls on the call stack when an error was thrown, with file names and line numbers. The top line is where the error happened, and the lines below show what called it. You can read it from error.stack or in the console.

Q: What are try, catch and finally for?
A: try/catch lets you run code that might throw and handle the error instead of crashing. If anything in try throws, execution jumps to catch, which receives the error. finally runs afterward either way, so it's good for cleanup like hiding a spinner.

Q: How do you throw and handle custom errors?
A: throw new Error('message') stops the function and passes the error up the call stack until a try/catch handles it. You can make custom types by extending Error, like class NotFoundError extends Error, and check them with instanceof. Throw Error objects, not strings, so you keep the stack trace.
