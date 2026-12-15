# Set: Programming Concepts and OOP
Description: Language-agnostic fundamentals: memory, typing, errors and concurrency, then object-oriented design: the four pillars, abstract classes vs interfaces, dependency injection and OOP vs FP.

Q: What's the difference between stack and heap memory?
A: The stack holds function calls and local variables. It's fast and cleaned up automatically, but small, so very deep recursion causes a stack overflow. The heap holds objects that need to live longer. It's bigger and slower, and a garbage collector frees it.

Q: What's the difference between compiled and interpreted languages?
A: A compiled language is translated to machine code ahead of time, so it runs fast, like C, Go and Rust. An interpreter runs the code as the program goes, which is more flexible but usually slower. Most modern languages mix both, like JavaScript engines compiling code while it runs.

Q: What's the difference between static and dynamic typing, and what are the trade-offs?
A: In a statically typed language (Java, TypeScript) types are checked before the program runs, so many bugs are caught early, but you write more annotations. In a dynamically typed one (JavaScript, Python) types are checked at runtime, so it's quicker to write but type mistakes show up later.

Q: How does garbage collection work at a high level?
A: Garbage collection automatically frees memory the program can no longer reach. The collector follows references from things like global variables and the call stack, and frees whatever it can't reach. Reachability counts, not whether you still need the data.

Q: Can a memory leak happen in a garbage-collected language?
A: Yes. The garbage collector only frees memory you can no longer reach, so data you still reference stays alive and memory keeps growing. Common causes are event listeners never removed, timers never cleared, and caches that only grow.

Q: What is variable scope, and why are global variables discouraged?
A: Scope defines where a variable can be accessed, like inside a block, a function or the whole program. Globals are discouraged because any code can change them, so bugs are hard to trace, and they make tests share state. Keep variables in the narrowest scope that works.

Q: Why are null values a common source of bugs, and how do you defend against them?
A: Using a property or method on null or undefined crashes at runtime, like a TypeError in JavaScript, and it's easy to forget a value might be missing. Defend with early-return guard clauses, default values and optional chaining (?.). In TypeScript, strictNullChecks forces you to handle it.

Q: How does exception handling work, and what are good practices for try/catch?
A: try runs code that might fail, catch handles the error, and finally runs cleanup either way. Catch only errors you can handle, and never leave an empty catch. With async/await, put the await inside try/catch or the rejection goes unhandled.

Q: What's the difference between concurrency and parallelism?
A: Concurrency means handling several tasks that overlap by taking turns, like a single-threaded Node server switching between requests while it waits on I/O. Parallelism means actually running tasks at the same instant on multiple CPU cores.

Q: What is a race condition, and when might a junior engineer run into one?
A: A race condition is when the result depends on the timing or order of operations that overlap. A classic case: an older fetch response arrives last and overwrites the newer one. Fix it by cancelling stale requests, and on the server use transactions or unique constraints.

Q: What is the difference between a class and an object?
A: A class is a blueprint that defines the data and behavior a kind of thing has. An object is an instance created from it, with its own values. For example, User is a class, and new User('Ana') creates an object.

Q: What are the four pillars of object-oriented programming?
A: Encapsulation bundles data with its methods and hides the internals. Abstraction exposes only what a caller needs. Inheritance lets a class reuse a parent's behavior. Polymorphism lets different types respond to the same call in their own way, like shape.area() working for a Circle or a Square.

Q: What is encapsulation, and what problem does it solve?
A: Encapsulation keeps an object's data private and exposes a small controlled interface. If balance can only change through deposit() and withdraw(), those methods can reject invalid amounts. It also lets you change the internals later without breaking callers.

Q: What's the difference between an abstract class and an interface?
A: An abstract class can hold shared code and abstract methods that subclasses implement, and a class can extend only one. An interface is only a contract of method signatures, and a class can implement many. Use an abstract class for related types, an interface for a shared capability.

Q: What is dependency injection, and why is it useful?
A: Dependency injection means passing a component's dependencies in from outside instead of creating them inside. For example, an OrderService takes a db in its constructor instead of calling new Database(). That makes it easy to test with a fake db and easy to swap.

Q: What are the key differences between object-oriented and functional programming?
A: OOP organizes code around objects that combine data and behavior and change their own state. FP uses pure functions and immutable data, composing small functions. A pure function gives the same output for the same input with no side effects, so it's easy to test. Most real code mixes both.
