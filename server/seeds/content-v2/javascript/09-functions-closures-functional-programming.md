# Set: Functions, Closures & Functional Programming
Description: First-class and higher-order functions, callbacks, default parameters, IIFEs, closures, partial application, currying and the core ideas of functional programming.

Q: What does it mean that functions are first-class in JavaScript?
A: Functions are treated as values, like numbers or objects. You can store them in variables, pass them as arguments and return them from other functions. That's what makes callbacks and higher-order functions possible.

Q: What is a higher-order function?
A: A higher-order function takes a function as an argument, returns a function, or both. Array methods like map and filter are examples, and so is setTimeout, since it takes a callback.

Q: What is a callback function, and why are callbacks useful?
A: A callback is a function passed into another function to be called later. It can run right away, like the function you pass to map, or later, like a click handler. Callbacks let you reuse logic: map handles the looping, and you supply what happens to each element.

Q: Does passing a callback make code asynchronous?
A: No. A callback is just a function passed as an argument; map and forEach call theirs synchronously, straight away. Code only becomes asynchronous when the callback is handed to an asynchronous API, like setTimeout, fetch or an event listener, which runs it later through the event loop.

Q: How do default parameters work?
A: You set a default in the parameter list, function greet(name = 'Guest'). It's used when the argument is missing or undefined, but not when it's null. Defaults can use earlier parameters, like function price(base, tax = base * 0.1).

Q: Why would you write a function that returns another function?
A: The returned function remembers the outer function's variables through a closure, so you configure it once and reuse it. For example, const greeter = greeting => name => `${greeting}, ${name}` lets you create sayHello = greeter('Hello'). It's called a function factory.

Q: How do arrow functions differ from regular functions?
A: Arrow functions have a shorter syntax, like const double = n => n * 2. They don't have their own this, using the one from the surrounding scope, and they can't be used as constructors. That makes them great for callbacks and a poor choice for object methods.

Q: What is a closure?
A: A closure is a function together with the variables from the scope where it was created. It keeps access to them even after the outer function has returned. For example, a createCounter function can return an inner function that keeps updating its own private count.

Q: How does a closure work when one function returns another?
A: When the outer function returns the inner one, its call is finished, but the inner function still holds a reference to the outer variables, so it can use them whenever it's called later. Each call to the outer function creates fresh variables, so each returned function has its own private state.

Q: Can you give an example of a closure you'd see in everyday code?
A: Any callback that uses variables from the function that created it. For example, a function that calls setTimeout(() => console.log(n), 1000) returns right away. A second later, the callback still logs n, because it closed over that function's variables. The variable stays in memory as long as the callback can still use it.

Q: How would you use a closure to keep data private, such as a counter or a bank balance?
A: Keep the data in a local variable of an outer function and return only the functions that may touch it. For example, function createAccount(start) { let balance = start; return { deposit(n) { balance += n; return balance; } }; }. Outside code can call deposit, but can't read balance directly.

Q: What are closures used for in practice?
A: Data privacy, like a counter only its inner functions can change. Function factories, where a returned function remembers its setup. And callbacks and event handlers, which remember the variables around them when they run later.

Q: What's the classic closure bug with var in a loop?
A: for (var i = 0; i < 3; i++) setTimeout(() => console.log(i), 0) logs 3, 3, 3. var creates a single i for the whole function, and the callbacks only run after the loop has finished, so they all see its final value. Using let fixes it, because let creates a new binding for each iteration, so each callback closes over its own i and logs 0, 1, 2.

Q: What is an IIFE, and why was it used?
A: An Immediately Invoked Function Expression is a function that runs as soon as it's defined: (function () { ... })(). It was used to create a private scope so variables didn't leak into the global scope. Today let, const and modules do that job, so IIFEs are rare.

Q: What is partial application?
A: Partial application creates a new function by presetting some of an existing function's arguments. For example, const addVAT = addTax.bind(null, 0.23) gives a function that only needs the amount. It makes specialized functions from general ones.

Q: What is currying?
A: Currying turns a function that takes several arguments into a chain of functions that each take one: add(a, b) becomes add(a)(b). Each call returns a function that remembers the earlier arguments through a closure. It makes presetting arguments easy, like const add5 = add(5).

Q: What's the difference between currying and partial application?
A: Currying turns a function into a chain of one-argument functions: add(1)(2)(3). Partial application presets some arguments and returns a function that takes the rest: add.bind(null, 10). Both rely on closures.

Q: What is function composition?
A: Composition combines simple functions so the output of one becomes the input of the next, building a more complex transformation. A pipe helper applies them left to right: pipe(trim, toLowerCase, removeSpaces)(input). It works best with small, pure, single-argument functions, which is why it's often paired with currying.

Q: What are the programming paradigms JavaScript supports?
A: JavaScript is multi-paradigm. Procedural code is a sequence of steps and functions. Object-oriented code models data as objects, using prototypes or classes. Functional code uses pure functions and immutable data. Most real codebases mix them.

Q: What's the difference between imperative and declarative programming?
A: Imperative code tells the computer how to do something step by step, like a for loop that pushes doubled values into a new array. Declarative code describes what you want, like arr.map(n => n * 2). React is declarative: you describe the UI and React updates the DOM.

Q: What is functional programming?
A: Functional programming builds programs from pure functions, immutable data and no side effects. Instead of changing state step by step, you transform data by chaining functions like map, filter and reduce. It's easier to test, since output depends only on input.

Q: What is a pure function?
A: A pure function always returns the same output for the same input and has no side effects, meaning it doesn't change anything outside itself. That makes it predictable and easy to test. To keep a function pure, don't mutate its inputs; return new values instead.

Q: What are side effects?
A: A side effect is anything a function does besides returning a value, like changing an outside variable, updating the DOM, logging or making an HTTP request. Programs need them, so the goal is to keep most logic pure and isolate the effects, as useEffect does in React.

Q: What is immutability, and how do you work with immutable data in JavaScript?
A: Immutability means never changing data in place; you create an updated copy instead. In JavaScript you use spread, { ...user, name } and [...items, newItem], or non-mutating methods like map and filter. React detects changes by comparing references, so it relies on this.
