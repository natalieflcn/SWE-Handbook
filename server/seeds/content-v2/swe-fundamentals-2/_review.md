# swe-fundamentals-2: before and after

38 answers changed, 0 left as they were (not listed).

## Programming Concepts and OOP (01-programming-concepts-and-oop.md)

**What's the difference between stack and heap memory?**

- Before: The stack stores function call frames and local variables. It's fast, managed automatically as functions are called and return, and small, so very deep recursion causes a stack overflow. The heap stores data whose size or lifetime isn't known at compile time, like objects and arrays. It's larger and slower to allocate from, and it's freed either manually (C) or by a garbage collector (Java, JavaScript, Python). Local variables usually hold either the value itself or a reference to heap data.
- After: The stack holds function calls and local variables. It's fast and cleaned up automatically, but small, so very deep recursion causes a stack overflow. The heap holds objects that need to live longer. It's bigger and slower, and a garbage collector frees it.

**What's the difference between compiled and interpreted languages?**

- Before: A compiled language is translated to machine code (or bytecode) ahead of time, so it starts fast and runs fast. C, Go and Rust work this way. An interpreter reads and runs the code at runtime, which is more flexible but usually slower. The split is really about how an implementation runs the language, not about the language itself. Most modern runtimes mix both: Java compiles to bytecode, and JavaScript engines use JIT compilation to turn hot code into machine code while the program runs.
- After: A compiled language is translated to machine code ahead of time, so it runs fast, like C, Go and Rust. An interpreter runs the code as the program goes, which is more flexible but usually slower. Most modern languages mix both, like JavaScript engines compiling code while it runs.

**What's the difference between static and dynamic typing, and what are the trade-offs?**

- Before: In a statically typed language (Java, Go, TypeScript) types are checked before the program runs, so many bugs are caught early, editors give better autocomplete and refactoring, and types act as documentation. The cost is more annotations and a slower start on small scripts. In a dynamically typed language (JavaScript, Python) types are checked while running, so code is quicker to write and more flexible, but type mistakes show up at runtime. Typing strength is a separate axis: Python is dynamic but strict about mixing types, while JavaScript silently converts them.
- After: In a statically typed language (Java, TypeScript) types are checked before the program runs, so many bugs are caught early, but you write more annotations. In a dynamically typed one (JavaScript, Python) types are checked at runtime, so it's quicker to write but type mistakes show up later.

**How does garbage collection work at a high level?**

- Before: Garbage collection automatically frees heap memory that the program can no longer reach. The collector starts from the roots, such as global variables and the current call stack, and follows references to mark every reachable object. In mark-and-sweep, anything left unmarked is unreachable, so its memory is freed. It's reachability that counts, not whether you still need the data. Some runtimes use reference counting instead, which can't free reference cycles on its own, and many collectors are generational because most objects die young.
- After: Garbage collection automatically frees memory the program can no longer reach. The collector follows references from things like global variables and the call stack, and frees whatever it can't reach. Reachability counts, not whether you still need the data.

**Can a memory leak happen in a garbage-collected language?**

- Before: Yes. The collector frees only unreachable memory, so data you no longer need but still reference stays alive and memory use keeps growing. Typical causes are event listeners that are never removed, timers that are never cleared, caches or global lists that only grow, and closures that hold large objects. To find one, compare heap snapshots or watch memory over time in a profiler, then look at what is still holding the references.
- After: Yes. The garbage collector only frees memory you can no longer reach, so data you still reference stays alive and memory keeps growing. Common causes are event listeners never removed, timers never cleared, and caches that only grow.

**What is variable scope, and why are global variables discouraged?**

- Before: Scope defines where a variable can be accessed, such as inside a block, a function or the whole program. Globals are discouraged because any code can read or change them, so it's hard to know who changed a value when something breaks. They can collide with names from other files or libraries, and they make code harder to test because tests share state. Keep variables in the narrowest scope that works, and pass values in as arguments instead.
- After: Scope defines where a variable can be accessed, like inside a block, a function or the whole program. Globals are discouraged because any code can change them, so bugs are hard to trace, and they make tests share state. Keep variables in the narrowest scope that works.

**Why are null values a common source of bugs, and how do you defend against them?**

- Before: Reading a property or calling a method on null or undefined crashes at runtime (a TypeError in JavaScript, a NullPointerException in Java), and it's easy to forget that a value might be missing. Defend by returning empty values instead of null where it makes sense, using guard clauses that return early, setting default values, and using language features such as optional chaining (?.), nullish coalescing (??) or Optional types. In TypeScript, strictNullChecks makes the compiler force you to handle the missing case.
- After: Using a property or method on null or undefined crashes at runtime, like a TypeError in JavaScript, and it's easy to forget a value might be missing. Defend with early-return guard clauses, default values and optional chaining (?.). In TypeScript, strictNullChecks forces you to handle it.

**How does exception handling work, and what are good practices for try/catch?**

- Before: try runs code that might fail, catch handles the error, and finally runs cleanup whether or not it failed. Good practice: throw real Error objects with clear messages, catch only errors you can actually handle, and never swallow an error silently with an empty catch. Rethrow or wrap it with the original as the cause if this layer can't deal with it, and let a central handler log it and send the response. Don't use exceptions for normal control flow. With async/await, put await calls inside try/catch or the rejection goes unhandled.
- After: try runs code that might fail, catch handles the error, and finally runs cleanup either way. Catch only errors you can handle, and never leave an empty catch. With async/await, put the await inside try/catch or the rejection goes unhandled.

**What's the difference between concurrency and parallelism?**

- Before: Concurrency means managing several tasks whose lifetimes overlap, so they make progress by taking turns. Parallelism means actually running several tasks at the same instant on multiple CPU cores. A single-threaded Node server is concurrent, because it switches between requests while waiting on I/O, but it isn't parallel for JavaScript code. Concurrency is about structure and waiting. Parallelism is about using more hardware to finish CPU-heavy work faster.
- After: Concurrency means handling several tasks that overlap by taking turns, like a single-threaded Node server switching between requests while it waits on I/O. Parallelism means actually running tasks at the same instant on multiple CPU cores.

**What is a race condition, and when might a junior engineer run into one?**

- Before: A race condition is when the result depends on the timing or order of operations that overlap. Juniors usually meet them in async code: two fetches where the older response arrives last and overwrites the newer one, a double click that submits a form twice, or two requests that read and then update the same database row. Fixes depend on the case: cancel stale requests with AbortController, disable the button while loading, and on the server use atomic updates, transactions, unique constraints or idempotency keys, because client-side fixes alone can't be trusted.
- After: A race condition is when the result depends on the timing or order of operations that overlap. A classic case: an older fetch response arrives last and overwrites the newer one. Fix it by cancelling stale requests, and on the server use transactions or unique constraints.

**What is the difference between a class and an object?**

- Before: A class is a blueprint that defines the data (fields) and behavior (methods) a kind of thing has. An object is a concrete instance created from that blueprint, with its own values for those fields. For example, User is a class, and the users you create from it with new User('Ana') are objects that each hold their own name. Some languages, like JavaScript, also let you create objects directly without a class.
- After: A class is a blueprint that defines the data and behavior a kind of thing has. An object is an instance created from it, with its own values. For example, User is a class, and new User('Ana') creates an object.

**What are the four pillars of object-oriented programming?**

- Before: Encapsulation bundles data with the methods that work on it and hides the internals. Abstraction exposes only what a caller needs and hides the complexity, like calling pay() without knowing how the payment works. Inheritance lets a class reuse and extend the behavior of a parent. Polymorphism lets different types respond to the same method call in their own way, so code that calls shape.area() works for a Circle or a Square without checking which it has. Many people now say inheritance is the pillar to use sparingly.
- After: Encapsulation bundles data with its methods and hides the internals. Abstraction exposes only what a caller needs. Inheritance lets a class reuse a parent's behavior. Polymorphism lets different types respond to the same call in their own way, like shape.area() working for a Circle or a Square.

**What is encapsulation, and what problem does it solve?**

- Before: Encapsulation keeps an object's internal state private and exposes a small controlled interface, so the object can protect its own invariants. If balance can only change through deposit() and withdraw(), those methods can reject invalid amounts, and no outside code can put the object in an impossible state. It also lets you change the internals later without breaking callers. In JavaScript you use # private fields or closures, and in Java or C# the private keyword.
- After: Encapsulation keeps an object's data private and exposes a small controlled interface. If balance can only change through deposit() and withdraw(), those methods can reject invalid amounts. It also lets you change the internals later without breaking callers.

**What's the difference between an abstract class and an interface?**

- Before: An abstract class can't be instantiated, but it can hold shared state and implemented methods as well as abstract ones that subclasses must provide, and a class can extend only one. An interface is only a contract of method signatures that a class promises to implement, and a class can implement many. Use an abstract class for related types that share code, and an interface for a capability that unrelated classes can have. JavaScript has neither natively, while TypeScript has both, though interfaces disappear at runtime.
- After: An abstract class can hold shared code and abstract methods that subclasses implement, and a class can extend only one. An interface is only a contract of method signatures, and a class can implement many. Use an abstract class for related types, an interface for a shared capability.

**What is dependency injection, and why is it useful?**

- Before: Dependency injection means passing a component's dependencies in from outside instead of creating them inside it. For example, an OrderService takes a db in its constructor rather than calling new Database() itself. That makes the class easy to test, because you pass in a fake db, and easy to change, because you can swap the real one without editing the class. It also makes dependencies visible in the constructor. Frameworks like Spring or NestJS automate the wiring with a container, but plain constructor arguments are enough.
- After: Dependency injection means passing a component's dependencies in from outside instead of creating them inside. For example, an OrderService takes a db in its constructor instead of calling new Database(). That makes it easy to test with a fake db and easy to swap.

**What are the key differences between object-oriented and functional programming?**

- Before: OOP organizes code around objects that combine data and behavior, and objects usually change their own state. FP organizes code around pure functions and immutable data, and builds programs by composing small functions. A pure function returns the same output for the same input and has no side effects, so it's easy to test and reason about. Most real code mixes both: classes for modeling things and pure functions for transforming data. React, for example, leans functional with components as functions of props and state.
- After: OOP organizes code around objects that combine data and behavior and change their own state. FP uses pure functions and immutable data, composing small functions. A pure function gives the same output for the same input with no side effects, so it's easy to test. Most real code mixes both.

## Debugging and Engineering Practice (02-debugging-and-engineering-practice.md)

**What is a stack trace, and how do you read one?**

- Before: A stack trace lists the function calls that were active when an error was thrown, with file names and line numbers. In JavaScript and Java the most recent call is at the top, while Python prints it last, so check the order. Read the error type and message first. Then find the first line that points into your own code rather than a library or framework, because that's usually where to start. Lines below it show how execution got there.
- After: A stack trace lists the function calls that were active when an error happened, with file names and line numbers. Read the error message first, then find the first line in your own code, because that's usually where to start.

**Your code throws an error you have never seen before. What's your process?**

- Before: First I read the full message and stack trace carefully and find the first line in my own code. Then I reproduce the error reliably so I can see which input triggers it. I check my assumptions with a debugger or log statements around the data flow to find where reality differs from what I expected. If I'm still stuck, I search the exact error message and read the official docs. I change one thing at a time so I know what fixed it, and I add a test so it doesn't come back.
- After: I read the full message and stack trace and find the first line in my own code. Then I reproduce it reliably and use a debugger or logs to see where reality differs from my assumptions. If I'm still stuck, I search the exact error message and the docs.

**When is a debugger more effective than print statements, and when are prints fine?**

- Before: A debugger is better when you need to inspect many variables, step through logic line by line, see the call stack, or when the bug depends on state you can't predict. Breakpoints and conditional breakpoints let you stop exactly where things go wrong. Print statements are fine for quick checks, for tracing the order of execution, and for async or timing issues where pausing would change the behavior. They're also often all you have in production, where you rely on structured logs.
- After: A debugger is better when you need to step through logic, inspect many variables or see the call stack. Print statements are fine for quick checks and for timing issues where pausing would change the behavior. In production, logs are often all you have.

**The code worked yesterday and is broken today. How do you find which change broke it?**

- Before: I start with what changed: git log and git diff since the last good state, plus anything outside the code, like dependency updates, config or environment changes, and new data. If the cause isn't obvious, I use git bisect: I mark a bad commit and a known good one, and Git binary-searches the history, checking out the middle commit each time until it names the first bad one. With a script that exits non-zero on failure, git bisect run can do it automatically.
- After: I start with what changed: git log and git diff, plus dependency updates, config or new data. If it isn't obvious, I use git bisect: I mark a bad and a known good commit, and Git tests the middle one each time until it finds the first bad commit.

**A user reports a bug you cannot reproduce. What are your next steps?**

- Before: I ask the reporter for exact steps, browser or device, account, time it happened and screenshots or a recording. Then I use logs, error tracking and the failed requests with their status codes to see which part of the code failed. I compare their environment and data with mine and try different conditions, like another browser, a slow network or the same account state. If I still can't reproduce it, I add logging around the suspected area, ship that, and ask them to tell me if it happens again.
- After: I ask for exact steps, browser or device, account and screenshots. Then I check logs and error tracking to see what failed. I try matching their environment and data. If I still can't reproduce it, I add logging and ask them to tell me if it happens again.

**How do you debug a problem that reproduces in production but not on your machine?**

- Before: I compare the environments: configuration and environment variables, software versions, the data, the hosting platform, traffic and network setup. Then I check production logs, error tracking and recent deployments to see when it started. I try to reproduce it locally with production-like config or a copy of the failing data, taking care not to expose real user data. If I need more information, I add targeted logging or use feature flags, and I don't debug by changing things directly on the live server.
- After: I compare the environments: configuration, versions, data and traffic. I check production logs and recent deployments to see when it started. Then I try to reproduce it locally with production-like config, without exposing real user data, and I never debug by changing the live server.

**Your code works locally but fails in CI. How do you investigate?**

- Before: I read the CI log for the first real error, not the last line, and then compare the environments. Common causes are different Node or package versions, missing environment variables or secrets, file names that differ only by case (Linux is case sensitive and macOS usually isn't), files that are git-ignored but needed, and tests that depend on timing or run order. I try to match CI locally, for example with a clean install from the lockfile or the same Docker image, and rerun it.
- After: I read the CI log for the first real error, not the last line. Then I compare environments: Node or package versions, missing environment variables, and file names that differ only by case, since Linux is case sensitive. I try to match CI locally with a clean install.

**A function in your service is slow. How do you find out why before optimizing?**

- Before: I measure first instead of guessing. I add timing around the function, check logs or tracing for where the time goes, and use a profiler or flame graph to see the hot spots. Browser tools like the Network tab or Lighthouse are for front-end pages, not server code. The usual culprits are database queries, so I run EXPLAIN on them and look for missing indexes or N+1 queries, then network calls to other services, then loops over large data. I fix the biggest cost, then measure again to confirm it helped.
- After: I measure first instead of guessing, using timing, logs or a profiler. The usual culprits are database queries (missing indexes, N+1 queries), then calls to other services. I fix the biggest cost, then measure again to confirm it helped.

**Why does naming matter, and how do you pick good names?**

- Before: Names communicate intent, so good names make code explain itself and reduce the need for comments. Use nouns for variables (userCount), verbs for functions (getUser), and is, has or can prefixes for booleans (isActive). Be consistent with the codebase's conventions, and avoid vague names like data or temp and cryptic abbreviations. A name should say what something is or does, not how it's implemented. If you struggle to name a function, it may be doing too many things.
- After: Names communicate intent, so good names make code explain itself. Use nouns for variables, verbs for functions and is or has prefixes for booleans, like isActive. Avoid vague names like data or temp, and follow the codebase's conventions.

**How do you decide between using a third-party library and writing it yourself?**

- Before: I use a library for problems that are complex and already well solved, such as dates, validation, authentication and cryptography. I check how well maintained it is, how popular, its size, license, security record and how well it fits my needs. I write it myself when the need is trivial, or when the library is heavy for one small feature, because every dependency adds upgrade work and security risk. I never write my own cryptography.
- After: I use a library for complex, well-solved problems like dates, authentication and cryptography, after checking it's maintained and fits my needs. I write it myself when the need is trivial, because every dependency adds upgrade work and security risk.

**What do you check before pushing code for review?**

- Before: I run the app and test the change manually, and I run the tests, linter and type checks. I remove debug logs, commented-out code and secrets, and I read my own diff as if I were the reviewer. I keep the change focused on one purpose, with clear commit messages. I pull the latest main and resolve any conflicts. Then I write a pull request description covering what changed, why, and how to test it, with screenshots for UI changes.
- After: I test the change manually and run the tests, linter and type checks. I read my own diff as if I were the reviewer and remove debug logs and secrets. Then I write a clear pull request description of what changed, why and how to test it.

**What do you look for when reviewing someone else's pull request?**

- Before: First, does it work and meet the requirements. Then, is it readable and consistent with the rest of the codebase, are there tests that cover edge cases, and are there security or performance problems. I also check that the scope is focused. When I comment, I'm specific and kind, I ask questions instead of assuming, and I separate must-fix issues from nitpicks, so the author knows what blocks the merge.
- After: First, does it work and meet the requirements. Then, is it readable and consistent with the codebase, and does it have tests. When I comment, I'm specific and kind, and I separate must-fix issues from nitpicks so the author knows what blocks the merge.

**You join a large, unfamiliar codebase and need to add a feature. How do you approach it?**

- Before: I read the README, get the project running locally, and run the tests. Then I find the entry point and trace a similar existing feature from start to finish, to learn how routes, data access and UI fit together. I use search and git log to see how things are done, and I follow existing conventions instead of introducing my own. I start with a small change and open an early PR. I try to figure out questions myself first, then ask specific ones.
- After: I read the README, get the project running and run the tests. Then I trace a similar existing feature from start to finish to see how the pieces fit, and follow the existing conventions. I start with a small change and ask specific questions after trying myself.

**What is technical debt, and how do you decide when to pay it down?**

- Before: Technical debt is the future cost of a shortcut or a messy design choice that made sense to ship quickly. Like financial debt, it charges interest as every change becomes slower and riskier. Some debt is a reasonable trade-off, such as launching a prototype fast. I pay it down when it keeps slowing the team or causing bugs in an area we touch often, usually in small steps alongside feature work, and I make it visible with a ticket instead of complaining about it.
- After: Technical debt is the future cost of a shortcut taken to ship quickly. Like financial debt, it charges interest: every change gets slower and riskier. I pay it down when it keeps slowing the team or causing bugs, in small steps alongside feature work.

## Behavioral and Teamwork (03-behavioral-and-teamwork.md)

**How do you approach learning a technology you have never used?**

- Before: I start with the official docs and a short tutorial to get the core ideas and vocabulary. Then I build a small project that uses it, because I learn most by hitting real problems. When I'm stuck, I search first and then ask a specific question. Once the basics feel solid, I build a bigger project or add it to a real feature, and I read other people's code to see common patterns and mistakes.
- After: I start with the official docs and a short tutorial for the core ideas. Then I build a small project, because I learn most by hitting real problems. When I'm stuck, I search first and then ask a specific question.

**You have been stuck on a task for several hours. When and how do you ask for help?**

- Before: I'd have asked sooner than several hours. First I try on my own for about 30 to 60 minutes: I reproduce the problem, shrink it to the smallest case, read the exact error, search the docs, and test my assumptions with a debugger or logs. Then I ask a teammate, and I come prepared: what I'm trying to do, what I expected, what happened and what I've already tried. That respects their time, and I often find the answer while writing the question. Afterward I write down the cause so I don't hit it again.
- After: I'd ask sooner than several hours. I try on my own for 30 to 60 minutes: reproduce it, read the error, search the docs. Then I ask a teammate and come prepared with what I expected, what happened and what I've tried.

**How do you react when a code review points out serious problems in your work?**

- Before: I assume good intent and focus on the code, not on me. I read every comment fully before replying, and I ask questions if something isn't clear. I fix what's valid, and if I disagree with a point, I explain my reasoning politely and listen to theirs. Afterward I note the lesson so I don't repeat the mistake, and I thank the reviewer, because a review is free training.
- After: I assume good intent and focus on the code, not on me. I read every comment fully, ask questions if something is unclear, and fix what's valid. If I disagree, I explain my reasoning politely. Then I note the lesson and thank the reviewer.

**You receive a task with unclear requirements. What do you do before writing code?**

- Before: I ask clarifying questions: who is this for, what does done look like, and what are the edge cases. Then I restate my understanding in writing and agree on acceptance criteria. I break the work into small pieces. If the answers can't come quickly, I build the part that's clear and flag the open questions instead of guessing. When it helps, I share a quick mock-up or a prototype so any misunderstanding shows up early, not after I've built the wrong thing.
- After: I ask clarifying questions: who is it for, what does done look like, and what are the edge cases. Then I write down my understanding and agree on it. If answers are slow, I build the clear part and flag the open questions instead of guessing.

**How do you prioritize when several tasks all seem urgent?**

- Before: I first clarify the impact and deadline of each one, and I ask my manager or the stakeholder which matters most, instead of deciding alone. I keep all the tasks written down in a tracker so nothing is forgotten. Then I work on one at a time, since switching between them wastes time. If something is going to slip, I tell the people affected early, with a new estimate, rather than letting them find out at the deadline.
- After: I clarify the impact and deadline of each task and ask my manager which matters most, instead of deciding alone. I keep the tasks written down and work on one at a time. If something will slip, I tell people early with a new estimate.

**How do you explain a technical problem to a non-technical person?**

- Before: I start with the impact in their terms: what's affected, how many users, and what it means for the business. I use an analogy instead of jargon, and I keep it short. I say what we're doing about it and when to expect an update. At the end I check they understood by asking if they have questions or by asking them to say it back, instead of assuming they followed.
- After: I start with the impact in their terms: what's affected and what it means for the business. I avoid jargon, use a simple analogy and keep it short. I say what we're doing and when they'll get an update, then check they understood.

**You disagree with a teammate's technical approach. What do you do?**

- Before: I listen first to understand their reasoning, because they may know something I don't. Then I explain my view with evidence, like trade-offs, an example or a quick prototype, and I keep the discussion about the problem, not the person. If we still disagree, we involve the tech lead or follow the team's decision process. Once a decision is made, I commit to it fully, even if it wasn't my choice, and I raise it again only if new facts appear.
- After: I listen first to understand their reasoning. Then I explain my view with evidence, like trade-offs or a quick prototype, and keep it about the problem, not the person. If we still disagree, we involve the tech lead, and once decided I commit to it.

**Tell me about a mistake or bug you shipped and what you did about it.**

- Before: Pick a real, small mistake and tell it in four steps: what happened, how you found it, how you fixed it, and what you changed so it can't happen the same way again. For example: "I pushed a change that broke the signup form because I hadn't tested an empty field. An error alert caught it, and I told my team right away instead of hiding it. I rolled the change back, shipped a fix with a regression test, and added validation checks to my pre-review checklist." Interviewers want to hear that you own a mistake quickly and learn from it, not that you never make one.
- After: Pick a real, small mistake and tell it in four steps: what happened, how you found it, how you fixed it, and what you changed so it won't repeat. For example: I broke the signup form by not testing an empty field, told my team right away, rolled it back, and added a regression test. Show you own mistakes and learn from them.

