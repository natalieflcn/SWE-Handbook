# Set: Language Fundamentals
Description: What JavaScript is, its data types, type coercion, equality, truthiness, variables and the basic building blocks of the language.

Q: How would you describe JavaScript as a language?
A: JavaScript is a high-level, dynamically typed, multi-paradigm language, meaning you can write procedural, object-oriented or functional code. It's single-threaded with a non-blocking event loop, and it runs in the browser and, through Node.js, on servers.

Q: Where is JavaScript used besides adding interactivity to web pages?
A: In the browser it updates the DOM and handles events, and frameworks like React build full apps with it. On the server, Node.js runs it to build APIs. It also powers mobile apps (React Native) and desktop apps (Electron).

Q: What are JavaScript's primitive types?
A: There are seven: string, number, bigint, boolean, undefined, null and symbol. Everything else, including arrays and functions, is an object. Primitives are immutable and compared by value, while objects are compared by reference. One well-known quirk: typeof null returns "object", a bug kept for backward compatibility.

Q: What does typeof return, and what are its quirks?
A: typeof returns a string naming a value's type: 'string', 'number', 'bigint', 'boolean', 'undefined', 'symbol', 'object' or 'function'. Its quirks are that typeof null is 'object', arrays are also 'object' (use Array.isArray instead), and typeof NaN is 'number'. Functions are objects, but typeof gives them their own 'function' result.

Q: What does it mean that JavaScript is dynamically typed?
A: Types belong to values, not variables. You don't declare a type, and the same variable can hold a number and later a string. Types are checked at runtime, so type errors only show up when the code runs rather than before it. That's the main gap TypeScript fills, by adding static type checking at build time.

Q: What is type coercion, and what's the difference between implicit and explicit coercion?
A: Type coercion is converting a value from one type to another. Explicit coercion is when you do it on purpose, like Number('42'). Implicit coercion is when JavaScript does it for you, like '5' * 2 giving 10. Implicit coercion causes bugs, so I prefer to convert explicitly.

Q: What happens when you use + versus -, * or / with a string and a number?
A: If either operand of + is a string, + concatenates, so '5' + 2 is '52'. The other arithmetic operators only work on numbers, so they convert strings to numbers: '5' - 2 is 3 and '5' * '2' is 10. If a string can't be converted, the result is NaN.

Q: How do you convert a string to a number, and a number to a string?
A: For string to number, use Number('42'), the unary plus +'42', or Number.parseInt and Number.parseFloat when the string may have trailing text like '42px'. For number to string, use String(42), num.toString() or a template literal. Number() returns NaN for anything that isn't fully numeric, while parseInt reads as far as it can.

Q: What's the difference between == and ===, and which do you use?
A: === compares value and type without converting anything. == converts both sides to a common type first, which gives surprises like 0 == '' being true. I default to === so comparisons are predictable.

Q: What are the falsy values in JavaScript?
A: There are eight: false, 0, -0, 0n (BigInt zero), '' (the empty string), null, undefined and NaN. Everything else is truthy, including '0', 'false', empty arrays and empty objects. This matters whenever a value is used as a condition, like if (count), because a valid 0 is treated as false.

Q: What's the difference between null and undefined?
A: undefined means a value hasn't been assigned: an uninitialized variable, a missing property or a function with no return value. null is an intentional "no value" that a developer sets on purpose. typeof undefined is 'undefined' while typeof null is 'object'. They're loosely equal (null == undefined) but not strictly equal.

Q: What's the difference between var, let and const?
A: var is function-scoped and can be redeclared. let and const are block-scoped, and using them before their declaration throws a ReferenceError. const can't be reassigned, but an object or array held in a const can still be changed. I default to const and use let only when a value needs reassigning.

Q: Can you change an array or object declared with const?
A: Yes. const prevents reassigning the variable, not changing the value it points to. You can push to a const array or update a property on a const object, but you can't assign a new array or object to that variable. To prevent changes to the object itself, use Object.freeze, which is shallow.

Q: What's the difference between an expression and a statement?
A: An expression produces a value, like 3 + 4 or a function call. A statement performs an action, like an if or a for loop. That's why you use a ternary, not an if, inside JSX or a template literal: only expressions are allowed there.

Q: What is the ternary operator, and when would you use it instead of an if statement?
A: condition ? a : b is an expression that returns one of two values. Because it produces a value, you can use it in assignments, returns and JSX, where an if can't go. I keep it for simple either/or values, since nested ternaries are hard to read.

Q: What is strict mode, and what does it change?
A: Strict mode, enabled with 'use strict', makes JavaScript throw errors instead of failing silently. For example, assigning to an undeclared variable throws instead of creating a global. ES modules and class bodies run in strict mode automatically.

Q: What's the difference between a function declaration and a function expression?
A: A function declaration is a statement, like function add() {}, and is fully hoisted, so you can call it before it appears in the code. A function expression assigns a function to a variable, like const add = function () {}, and can only be called after that line runs. Arrow functions are always expressions.

Q: What's the difference between a parameter and an argument?
A: A parameter is the named placeholder in a function's definition, like value in function square(value). An argument is the actual value passed in the call, like 4 in square(4). Missing arguments become undefined.

Q: What's the difference between dot notation and bracket notation for accessing properties?
A: Dot notation, user.name, works when you know the property name. Bracket notation, user[key], takes any expression, so you use it when the key is in a variable or contains spaces or hyphens. A common bug is writing obj.key when you meant obj[key].

Q: What do break and continue do in a loop?
A: continue skips the rest of the current iteration and moves on to the next one. break exits the loop entirely. Both work in for, for...of, while and do...while loops, but not inside forEach, because forEach calls a function for each element and there's no loop to break out of.

Q: What is a guard clause?
A: A guard clause is an early return at the top of a function that exits when a condition isn't met, like if (!user) return;. It replaces nested if/else blocks, so the main logic isn't deeply indented and is easier to read. It's a common pattern for validating inputs or handling edge cases before doing the real work.

Q: What does refactoring mean?
A: Refactoring is restructuring existing code without changing what it does, to make it easier to read and maintain. Examples are moving duplicated code into a function or renaming things clearly. Tests make it safer, because they confirm the behavior didn't change.

Q: How do you debug JavaScript in the browser?
A: Beyond console.log, I use the DevTools debugger. I set breakpoints in the Sources panel or write a debugger; statement, then when execution pauses I inspect variables and the call stack and step through the code line by line.

Q: How do you approach a programming problem you haven't seen before?
A: First I make sure I understand the problem, asking about inputs, outputs and edge cases. Then I break it into smaller steps and talk through my approach before coding. Finally I test it with a few examples, including edge cases.
