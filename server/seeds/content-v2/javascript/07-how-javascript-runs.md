# Set: How JavaScript Runs
Description: What happens behind the scenes: the engine and runtime, JIT compilation, the call stack and heap, execution contexts, memory, garbage collection and copying values.

Q: What is a JavaScript engine, and what are its main parts?
A: The engine is the program that runs JavaScript, like V8 in Chrome and Node.js. Its two main parts are the call stack, where code is executed, and the heap, where objects are stored. It also handles garbage collection.

Q: Is JavaScript interpreted or compiled?
A: It's a mix of both, called just-in-time (JIT) compilation. The engine, like V8 in Chrome, compiles the code right before running it instead of ahead of time. It also speeds up the parts that run often, so it's faster than interpreting line by line.

Q: What's the difference between the JavaScript engine and the runtime?
A: The engine only executes JavaScript. The runtime is the environment around it: in a browser, the engine plus Web APIs like the DOM, fetch and timers, and the event loop. Node.js has the same V8 engine but different APIs, which is why document exists in the browser but not in Node.

Q: What is an execution context?
A: An execution context is the environment a piece of code runs in. It holds the variables, the scope chain and the value of this. The global one is created first, and every function call creates a new one.

Q: What is the call stack?
A: The call stack tracks where the program is. Each function call is pushed on top, and when the function returns it's popped off. JavaScript has one call stack, so it does one thing at a time, and infinite recursion overflows it.

Q: What is a stack overflow, and how do you avoid one?
A: A stack overflow happens when the call stack grows past its limit, almost always from recursion that never reaches its base case. JavaScript throws "Maximum call stack size exceeded". The fix is to make sure every recursive path moves toward a base case.

Q: What does it mean that JavaScript is single-threaded but non-blocking?
A: JavaScript has one thread and one call stack, so it runs one piece of code at a time. It stays non-blocking because slow work like network requests and timers is handed to the browser or Node. When it finishes, the event loop runs its callback once the stack is empty.

Q: How do primitives and objects differ in memory?
A: A variable holding a primitive holds the value itself, so copies are independent. A variable holding an object holds a reference to it, so copying the variable gives two names for the same object. That's why === compares objects by reference, not contents.

Q: Is JavaScript pass-by-value or pass-by-reference?
A: JavaScript is always pass-by-value, but for objects the value passed is a reference. So if a function changes a property of an object it received, the caller sees it. If the function reassigns its parameter to a new object, the caller's variable is unaffected.

Q: What's the difference between a shallow copy and a deep copy?
A: A shallow copy makes a new top-level object, but nested objects are still shared with the original. Spread and slice make shallow copies. A deep copy duplicates everything all the way down; use structuredClone for that.

Q: How does garbage collection work in JavaScript?
A: Engines use mark-and-sweep. Starting from roots like global variables, the garbage collector marks every object it can reach. Anything unmarked is unreachable, so its memory is freed.

Q: What is a memory leak in JavaScript, and what causes one?
A: A memory leak is memory that's no longer needed but can't be freed because something still references it. Common causes are event listeners never removed, timers never cleared, and global variables or caches that keep growing.

Q: How do you prevent and find memory leaks?
A: Remove event listeners and clear timers when you're done, for example in a React useEffect cleanup, and avoid growing global data. To find leaks, take heap snapshots in Chrome DevTools' Memory panel and look for objects that keep growing.

Q: Why do closures affect memory?
A: A closure keeps a reference to the variables of the scope it was created in. While the function is reachable, those variables can't be garbage collected. That's usually what you want, but a long-lived closure holding a large object it doesn't need causes a leak.
