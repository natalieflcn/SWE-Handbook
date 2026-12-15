# javascript: before and after

259 answers changed, 48 left as they were (not listed).

## Language Fundamentals (01-language-fundamentals.md)

**How would you describe JavaScript as a language?**

- Before: JavaScript is a high-level, multi-paradigm, dynamically typed language that's just-in-time compiled. High-level means the engine manages memory for you through garbage collection. Multi-paradigm means you can write procedural, object-oriented or functional code. It's single-threaded with a non-blocking event loop, and its objects use prototypal inheritance. It runs in the browser and, through Node.js, on servers.
- After: JavaScript is a high-level, dynamically typed, multi-paradigm language, meaning you can write procedural, object-oriented or functional code. It's single-threaded with a non-blocking event loop, and it runs in the browser and, through Node.js, on servers.

**Where is JavaScript used besides adding interactivity to web pages?**

- Before: In the browser it updates the DOM, handles events and loads data from servers, and frameworks like React, Angular and Vue use it to build full single-page applications. On the server, Node.js runs JavaScript to build APIs and talk to databases. It also powers mobile apps (React Native), desktop apps (Electron) and most front-end build tooling.
- After: In the browser it updates the DOM and handles events, and frameworks like React build full apps with it. On the server, Node.js runs it to build APIs. It also powers mobile apps (React Native) and desktop apps (Electron).

**What is type coercion, and what's the difference between implicit and explicit coercion?**

- Before: Type coercion is converting a value from one type to another. Explicit coercion is when you do it on purpose, like Number('42') or String(42). Implicit coercion is when JavaScript does it automatically during an operation, like '5' * 2 giving 10. Implicit coercion is a common source of bugs, so I prefer to convert explicitly.
- After: Type coercion is converting a value from one type to another. Explicit coercion is when you do it on purpose, like Number('42'). Implicit coercion is when JavaScript does it for you, like '5' * 2 giving 10. Implicit coercion causes bugs, so I prefer to convert explicitly.

**What's the difference between == and ===, and which do you use?**

- Before: === is strict equality: it compares value and type without converting anything. == is loose equality: it converts both sides to a common type first, which gives surprising results like 0 == '' being true. I default to === so comparisons are predictable. The one exception is value == null, which checks for both null and undefined at once.
- After: === compares value and type without converting anything. == converts both sides to a common type first, which gives surprises like 0 == '' being true. I default to === so comparisons are predictable.

**What's the difference between var, let and const?**

- Before: var is function-scoped, can be redeclared and is hoisted with the value undefined. let and const are block-scoped and sit in the temporal dead zone until their declaration runs, so using them early throws a ReferenceError. const can't be reassigned, but it doesn't make objects immutable: you can still change the properties of a const object or the elements of a const array. I default to const and use let only when a value needs reassigning.
- After: var is function-scoped and can be redeclared. let and const are block-scoped, and using them before their declaration throws a ReferenceError. const can't be reassigned, but an object or array held in a const can still be changed. I default to const and use let only when a value needs reassigning.

**What's the difference between an expression and a statement?**

- Before: An expression produces a value, like 3 + 4, a function call or a ternary. A statement performs an action and doesn't produce a value, like an if statement, a for loop or a variable declaration. The distinction matters where only expressions are allowed, such as inside template literal placeholders or JSX curly braces, which is why you use a ternary there instead of an if.
- After: An expression produces a value, like 3 + 4 or a function call. A statement performs an action, like an if or a for loop. That's why you use a ternary, not an if, inside JSX or a template literal: only expressions are allowed there.

**What is the ternary operator, and when would you use it instead of an if statement?**

- Before: The ternary condition ? a : b is an expression that returns one of two values based on a condition. Because it produces a value, you can use it in assignments, return statements, template literals and JSX, where an if statement can't go. I use it for simple either/or values and stick to if/else when the logic is complex or has side effects, since nested ternaries are hard to read.
- After: condition ? a : b is an expression that returns one of two values. Because it produces a value, you can use it in assignments, returns and JSX, where an if can't go. I keep it for simple either/or values, since nested ternaries are hard to read.

**What is strict mode, and what does it change?**

- Before: Strict mode, enabled with 'use strict', makes JavaScript throw errors instead of failing silently. For example, assigning to an undeclared variable throws instead of creating a global, and this is undefined in plain function calls instead of the global object. It also reserves words for future features. ES modules and class bodies run in strict mode automatically.
- After: Strict mode, enabled with 'use strict', makes JavaScript throw errors instead of failing silently. For example, assigning to an undeclared variable throws instead of creating a global. ES modules and class bodies run in strict mode automatically.

**What's the difference between a parameter and an argument?**

- Before: A parameter is the named placeholder in a function's definition, like value in function square(value). An argument is the actual value passed in when the function is called, like 4 in square(4). JavaScript doesn't enforce matching counts: missing arguments become undefined, and extra ones are ignored unless you collect them with rest parameters.
- After: A parameter is the named placeholder in a function's definition, like value in function square(value). An argument is the actual value passed in the call, like 4 in square(4). Missing arguments become undefined.

**What's the difference between dot notation and bracket notation for accessing properties?**

- Before: Dot notation, like user.name, works when you know the property name ahead of time and it's a valid identifier. Bracket notation, like user[key], takes any expression, so you use it when the key is in a variable, is computed, or contains characters like spaces or hyphens. A common bug is writing obj.key when you meant obj[key], which looks up a property literally named "key".
- After: Dot notation, user.name, works when you know the property name. Bracket notation, user[key], takes any expression, so you use it when the key is in a variable or contains spaces or hyphens. A common bug is writing obj.key when you meant obj[key].

**What does refactoring mean?**

- Before: Refactoring is restructuring existing code without changing what it does, to make it easier to read, maintain or extend. Typical examples are moving duplicated code into a shared function, renaming things more clearly or splitting up a large function. Having tests in place makes refactoring safer, because they confirm the behavior didn't change.
- After: Refactoring is restructuring existing code without changing what it does, to make it easier to read and maintain. Examples are moving duplicated code into a function or renaming things clearly. Tests make it safer, because they confirm the behavior didn't change.

**How do you debug JavaScript in the browser?**

- Before: Beyond console.log, I use the DevTools debugger. You can set breakpoints in the Sources panel, or write a debugger; statement in the code, which pauses execution there while DevTools is open. While paused, you can inspect variables and the call stack, step through code line by line and watch expressions. console.table and console.error also help, for showing arrays of objects and flagging errors.
- After: Beyond console.log, I use the DevTools debugger. I set breakpoints in the Sources panel or write a debugger; statement, then when execution pauses I inspect variables and the call stack and step through the code line by line.

**How do you approach a programming problem you haven't seen before?**

- Before: First I make sure I understand the problem completely, asking about inputs, outputs and edge cases. Then I break it into smaller subproblems, research anything I don't know and write pseudocode before real code. In an interview, I also talk through my approach and its trade-offs before coding, then test it with a few examples, including edge cases.
- After: First I make sure I understand the problem, asking about inputs, outputs and edge cases. Then I break it into smaller steps and talk through my approach before coding. Finally I test it with a few examples, including edge cases.

## Strings (02-strings.md)

**If strings are primitives, how can you call methods on them?**

- Before: When you call a method on a string primitive, JavaScript temporarily wraps it in a String object, a process called autoboxing. The method runs on that wrapper, which is then discarded, and the result comes back as a primitive. The same happens with numbers and booleans. That's why 'hi'.toUpperCase() works even though 'hi' isn't an object.
- After: JavaScript temporarily wraps the string primitive in a String object, called autoboxing, runs the method on it and returns a primitive result. That's why 'hi'.toUpperCase() works even though 'hi' isn't an object.

**Are strings mutable in JavaScript?**

- Before: No, strings are immutable. Methods like toUpperCase, replace and slice never change the original string; they return a new one. Assigning to an index, like str[0] = 'X', silently does nothing, or throws in strict mode. To "change" a string you build a new one and reassign the variable. Because every method returns a new string, you can chain them, like str.trim().toLowerCase().
- After: No, strings are immutable. Methods like toUpperCase, replace and slice return a new string instead of changing the original, and assigning to an index like str[0] = 'X' does nothing. To change a string you build a new one, and you can chain methods, like str.trim().toLowerCase().

**How do you get a string's length and access its characters?**

- Before: str.length gives the number of characters (strictly, UTF-16 code units, so some emoji count as two). You read a character with bracket notation, str[0], or with str.at(-1), which also accepts negative indexes to count from the end. charAt(i) is the older equivalent of bracket access.
- After: str.length gives the number of characters. You read a character with bracket notation, str[0], or with str.at(-1), which accepts negative indexes to count from the end.

**What's the difference between slice and substring?**

- Before: Both return part of a string, from a start index up to but not including an end index, without changing the original. The difference is negative numbers: slice counts them from the end, so 'airline'.slice(-4) is 'line', while substring treats them as 0. substring also swaps its arguments if the start is greater than the end. I use slice, since it behaves the same way as the array version.
- After: Both return part of a string, from a start index up to but not including an end index, without changing the original. The difference is negative numbers: slice counts them from the end, so 'airline'.slice(-4) is 'line', while substring treats them as 0. I use slice, since arrays have it too.

**Why should you normalize a string's case before comparing it?**

- Before: String comparisons and methods like includes are case-sensitive, so 'Knife' and 'knife' don't match. When comparing user input, such as emails, usernames or search terms, I convert both sides with toLowerCase() and usually trim() whitespace first. For comparisons across languages, localeCompare with a sensitivity option is more reliable.
- After: String comparisons are case-sensitive, so 'Knife' and 'knife' don't match. When comparing user input like emails or search terms, I convert both sides with toLowerCase() and usually trim() the whitespace first.

**What's the difference between replace and replaceAll?**

- Before: With a string pattern, replace changes only the first match and replaceAll changes every match. Both return a new string. Before replaceAll existed (ES2021), you replaced all matches with a regular expression and the global flag, like str.replace(/ /g, ''). Both methods also accept regular expressions, but replaceAll requires the g flag on one.
- After: With a string pattern, replace changes only the first match and replaceAll changes every match. Both return a new string. Older code does the same with a regular expression and the g flag, like str.replace(/ /g, '').

**How do split and join work together?**

- Before: split breaks a string into an array at a separator, so 'a-b-c'.split('-') gives ['a', 'b', 'c']. join does the opposite, combining an array into a string with a separator, like words.join(' '). Together they're a common pattern for transforming text: split into words, map over them, then join them back, for example to capitalize every word in a sentence.
- After: split breaks a string into an array at a separator, so 'a-b-c'.split('-') gives ['a', 'b', 'c']. join does the opposite, combining an array into a string, like words.join(' '). Together they let you split a sentence into words, map over them, and join them back.

**What are template literals, and why use them instead of concatenation?**

- Before: Template literals are strings written with backticks that can embed expressions with ${...}, like `Hello, ${name}`. They're easier to read than chaining + operators, can span multiple lines without escape characters and can hold any expression, including function calls and ternaries. Tagged templates go further, letting a function process the string, which libraries like styled-components use.
- After: Template literals are strings written with backticks that can embed expressions with ${...}, like `Hello, ${name}`. They're easier to read than chaining + operators, can span multiple lines and can hold any expression, including function calls and ternaries.

## Array Methods (03-array-methods.md)

**What are the ways to create an array, and what's the catch with new Array?**

- Before: The usual way is an array literal, [1, 2, 3]. You can also use new Array(...), Array.of(...) or Array.from(...). The catch is that new Array(3) with a single number creates an empty array of length 3, not [3]. Array.of(3) always creates an array of its arguments, and Array.from({ length: 3 }, fn) creates a filled array.
- After: The usual way is an array literal, [1, 2, 3]. You can also use new Array(), Array.of() or Array.from(). The catch is that new Array(3) with a single number creates an empty array of length 3, not [3], while Array.of(3) gives [3].

**How do you add and remove elements at the start and end of an array?**

- Before: push adds to the end and pop removes from the end; unshift adds to the start and shift removes from the start. All four change the original array. push and unshift return the new length, while pop and shift return the removed element. Adding or removing at the start is slower on large arrays, because every other element has to be re-indexed.
- After: push adds to the end and pop removes from the end; unshift adds to the start and shift removes from the start. All four change the original array. push and unshift return the new length, while pop and shift return the removed element.

**How does slice work with its arguments?**

- Before: arr.slice(start, end) returns the elements from start up to but not including end, so [10, 20, 30, 40].slice(1, 3) is [20, 30]. Leaving out end goes to the end of the array, negative indexes count from the end so slice(-1) gives a one-element array with the last item, and slice() with no arguments makes a shallow copy.
- After: arr.slice(start, end) returns the elements from start up to but not including end, so [10, 20, 30, 40].slice(1, 3) is [20, 30]. Leaving out end goes to the end of the array, negative indexes count from the end, and slice() with no arguments makes a shallow copy.

**How do you use splice to remove or insert elements?**

- Before: arr.splice(start, deleteCount, ...items) removes deleteCount elements starting at start, inserts any items in their place and returns the removed elements. arr.splice(2, 1) removes the element at index 2, and arr.splice(2, 0, 'x') inserts 'x' at index 2 without removing anything. A common use is removing an item by index when mutating is fine: arr.splice(arr.indexOf(item), 1).
- After: arr.splice(start, deleteCount, ...items) removes elements from start, inserts any items in their place and returns the removed ones. arr.splice(2, 1) removes the element at index 2, and arr.splice(2, 0, 'x') inserts 'x' at index 2 without removing anything.

**What does the at method do?**

- Before: arr.at(i) returns the element at index i, like bracket notation, but it also accepts negative indexes: arr.at(-1) is the last element. That's cleaner than arr[arr.length - 1], and it works on strings too. Bracket notation with a negative number doesn't count from the end; arr[-1] looks up a property named "-1", which is undefined.
- After: arr.at(i) returns the element at index i, like bracket notation, but it also accepts negative indexes: arr.at(-1) is the last element. That's cleaner than arr[arr.length - 1]. arr[-1] doesn't work that way; it just returns undefined.

**What's the difference between forEach and a for...of loop?**

- Before: Both visit every element, but forEach calls a callback for each one, passing the element, index and whole array. Because it's a callback, you can't break or continue, and await inside it doesn't pause the loop. for...of is a plain loop, so it supports break, continue and await. I use forEach for simple side effects and for...of when I need control over the loop.
- After: Both visit every element, but forEach calls a callback for each one. Because it's a callback, you can't break or continue, and await inside it doesn't pause the loop. for...of is a plain loop, so it supports break, continue and await. I use forEach for simple side effects and for...of when I need control.

**What's the difference between forEach and map?**

- Before: forEach runs a function for each element and returns undefined; it's for side effects like logging or updating the DOM. map runs a function for each element and returns a new array of the results, the same length as the original. If you're building a new array from an existing one, use map; using forEach to push into another array is a sign map was the better choice.
- After: forEach runs a function for each element and returns undefined; it's for side effects like logging. map returns a new array of the results, the same length as the original. If you're building a new array, use map.

**Explain map, filter and reduce.**

- Before: All three are non-mutating higher-order methods whose callback receives the element, index and array. map transforms each element and returns a new array of the same length. filter returns a new array with only the elements for which the callback returns true. reduce combines all the elements into a single value by passing an accumulator through each call, like summing numbers. Together they replace most manual loops with a declarative style.
- After: All three return a new result without changing the original array. map transforms each element and returns a new array of the same length. filter returns a new array with only the elements for which the callback returns true. reduce combines all the elements into a single value, like a sum.

**How does reduce work, and what is the initial value for?**

- Before: arr.reduce((acc, cur) => ..., initialValue) calls the callback for each element, and whatever it returns becomes the accumulator for the next call; the final accumulator is the result. For a sum: arr.reduce((acc, cur) => acc + cur, 0). Always pass the initial value. Without it, reduce uses the first element as the accumulator, which throws on an empty array and breaks when you're building an object or array.
- After: arr.reduce((acc, cur) => ..., initialValue) calls the callback for each element, and what it returns becomes the accumulator for the next call; the final accumulator is the result. For a sum: arr.reduce((acc, cur) => acc + cur, 0). Always pass the initial value, because without it reduce throws on an empty array.

**What can reduce be used for besides summing numbers?**

- Before: Anything that turns an array into a single value of any type: finding a maximum by keeping the larger of acc and cur, counting occurrences into an object, grouping items by a property, flattening arrays or building a lookup object from a list of records. For readability, I use a more specific method when one exists, like Math.max(...arr) or Object.groupBy.
- After: Anything that turns an array into a single value of any type: a maximum, counts of occurrences in an object, items grouped by a property, or a lookup object built from a list of records. When a more specific method exists, like Math.max(...arr), I use that for readability.

**What's the difference between find, findIndex, findLast and filter?**

- Before: find returns the first element that matches a condition, or undefined if none does. findIndex returns that element's index, or -1. findLast and findLastIndex search from the end. filter returns an array of every match. When you expect one result, like looking up a user by id, find is clearer and stops at the first match instead of scanning the whole array.
- After: find returns the first element that matches a condition, or undefined if none does. findIndex returns that element's index, or -1. findLast and findLastIndex search from the end. filter returns an array of every match. When you expect one result, like a user by id, find is clearer and stops at the first match.

**What's the difference between includes, some and every?**

- Before: includes checks whether an array contains a specific value using strict equality, so it works for primitives but can't find an object by its properties. some takes a callback and returns true if at least one element passes it, and every returns true only if all elements pass. some and every stop as soon as the answer is known. Note that every returns true for an empty array.
- After: includes checks whether an array contains a specific value, so it works for primitives but can't find an object by its properties. some takes a callback and returns true if at least one element passes it, and every returns true only if all elements pass. Both stop as soon as the answer is known.

**What do flat and flatMap do?**

- Before: flat flattens nested arrays one level by default, or deeper with a depth argument like flat(2) or flat(Infinity). flatMap maps each element and then flattens the result by exactly one level, in a single pass. It's useful when each element maps to an array, like collecting every transaction across a list of accounts with accounts.flatMap(acc => acc.transactions).
- After: flat flattens nested arrays one level by default, or deeper with a depth argument like flat(2). flatMap maps each element and then flattens the result one level, in a single step. It's useful when each element maps to an array, like accounts.flatMap(acc => acc.transactions).

**Why does [10, 1, 2].sort() give [1, 10, 2], and how do you sort numbers correctly?**

- Before: By default, sort converts the elements to strings and compares them in UTF-16 code unit order, so '10' comes before '2'. To sort numbers, pass a compare function: (a, b) => a - b for ascending and (a, b) => b - a for descending. A negative return puts a first and a positive return puts b first. sort also mutates the original array; toSorted returns a sorted copy instead.
- After: By default, sort converts the elements to strings and compares them as text, so '10' comes before '2'. To sort numbers, pass a compare function: (a, b) => a - b for ascending and (a, b) => b - a for descending. Also, sort mutates the original array; toSorted returns a sorted copy.

**How do you sort an array of objects by a property?**

- Before: Pass a compare function that compares that property: users.sort((a, b) => a.age - b.age) for numbers, or users.sort((a, b) => a.name.localeCompare(b.name)) for strings, since localeCompare handles case and accents properly. Use toSorted instead if the original array shouldn't change, for example when it's React state.
- After: Pass a compare function that compares that property: users.sort((a, b) => a.age - b.age) for numbers, or users.sort((a, b) => a.name.localeCompare(b.name)) for strings. Use toSorted instead if the original array shouldn't change, for example when it's React state.

**Which array methods mutate the original array, and why does it matter?**

- Before: push, pop, shift, unshift, splice, sort, reverse and fill all mutate. map, filter, slice, concat and the newer toSorted, toReversed, toSpliced and with return new arrays. It matters when other code holds a reference to the same array, and especially in React, where state has to be updated with a new array rather than a mutated one for the change to be detected.
- After: push, pop, shift, unshift, splice, sort, reverse and fill mutate. map, filter, slice, concat and the newer toSorted, toReversed, toSpliced and with return new arrays. It matters in React, where state has to be updated with a new array rather than a mutated one for the change to be detected.

**What does fill do?**

- Before: arr.fill(value, start, end) sets elements to a value from start up to but not including end, and mutates the array. It's often paired with new Array(n) to create an array of a given size, like new Array(5).fill(0). Be careful filling with an object: every slot gets the same object reference, so use Array.from with a function to create separate objects.
- After: arr.fill(value) sets every element to a value and mutates the array, like new Array(5).fill(0). The gotcha is that filling with an object puts the same object reference in every slot, so use Array.from with a function to create separate objects.

**How do you group array elements, for example deposits versus withdrawals?**

- Before: Object.groupBy(array, callback), added in ES2024, calls the callback for each element and uses its return value as the group key. Object.groupBy(movements, m => m > 0 ? 'deposits' : 'withdrawals') returns an object with a deposits array and a withdrawals array. It's especially useful for grouping objects by a property. Map.groupBy does the same but returns a Map, which allows non-string keys.
- After: Object.groupBy(array, callback) calls the callback for each element and uses its return value as the group key. Object.groupBy(movements, m => m > 0 ? 'deposits' : 'withdrawals') returns an object with a deposits array and a withdrawals array. Map.groupBy does the same but returns a Map.

**What is method chaining with arrays, and what should you watch out for?**

- Before: Because map, filter and similar methods return new arrays, you can chain them: arr.filter(...).map(...).reduce(...). It's readable and declarative, but each step loops over the array again, so long chains on very large arrays can be slow. Avoid chaining methods that mutate, like splice or sort. When debugging, inspect the result of each step to find where things go wrong.
- After: Because map, filter and similar methods return new arrays, you can chain them: arr.filter(...).map(...).reduce(...). It's readable, but each step loops over the array again, so long chains on very large arrays can be slow. Avoid chaining methods that mutate, like sort.

**How do you check whether a value is an array?**

- Before: Array.isArray(value). typeof returns 'object' for arrays, so it can't tell an array from a plain object. Array.isArray also works across iframes, where instanceof Array can fail because each frame has its own Array constructor.
- After: Array.isArray(value). typeof returns 'object' for arrays, so it can't tell an array from a plain object.

## Destructuring, Spread & Modern Operators (04-destructuring-spread-modern-operators.md)

**What is destructuring?**

- Before: Destructuring is ES6 syntax for unpacking values from arrays, or properties from objects, into separate variables. Array destructuring works by position, const [first, second] = arr, and object destructuring works by property name, const { name, age } = user. It's used everywhere in modern JavaScript, from function parameters to React hooks like const [count, setCount] = useState(0).
- After: Destructuring unpacks values from arrays, or properties from objects, into separate variables. Arrays work by position, const [first, second] = arr, and objects by name, const { name, age } = user. React uses it everywhere, like const [count, setCount] = useState(0).

**How do you swap two variables with destructuring?**

- Before: [a, b] = [b, a]. The right side builds a temporary array of the current values, and the left side destructures it back in the opposite order, so you don't need a temporary variable. If the previous line has no semicolon, start this one with one, since a line beginning with [ can merge into the line before it.
- After: [a, b] = [b, a]. The right side builds a temporary array of the current values, and the left side destructures it back in the opposite order, so you don't need a temporary variable.

**Why destructure an object in a function's parameters?**

- Before: With one options object, like function createUser({ name, role = 'student', active = true }), callers pass arguments by name instead of remembering their order, can leave out optional ones, and get defaults that are defined in one place. It also documents which properties the function uses. It's the same pattern React components use for props.
- After: With one options object, like function createUser({ name, role = 'student' }), callers pass arguments by name instead of remembering their order, and defaults live in one place. It's the same pattern React components use for props.

**What does the spread operator do?**

- Before: Spread, written ..., expands an iterable like an array, string, Set or Map into individual elements, or an object into its properties. Common uses are copying arrays and objects, [...arr] and { ...obj }; merging them, [...a, ...b] and { ...defaults, ...options }; and passing array elements as separate function arguments, Math.max(...nums). Every copy it makes is shallow.
- After: Spread, written ..., expands an array, string or other iterable into individual elements, or an object into its properties. Common uses are copying, [...arr] and { ...obj }; merging, [...a, ...b] and { ...defaults, ...options }; and passing array elements as arguments, Math.max(...nums). Copies are shallow.

**How do you copy or merge objects with spread, and what's the catch?**

- Before: { ...obj } creates a shallow copy, and { ...a, ...b } merges two objects, with later properties overwriting earlier ones of the same name. That makes { ...user, name: 'New' } a clean way to update one property without mutating the original, which is the standard pattern for React state. The catch is that the copy is shallow: nested objects are still shared, so changing a nested property changes the original too.
- After: { ...obj } makes a shallow copy and { ...a, ...b } merges objects, with later properties winning. { ...user, name: 'New' } updates one property without mutating the original, the standard pattern for React state. The catch is that nested objects are still shared.

**What's the difference between spread and rest?**

- Before: They use the same ... syntax but do opposite things. Spread expands an iterable into separate values and appears where values are used, like in an array literal or a function call. Rest collects multiple values into an array or object and appears where values are received, like on the left side of a destructuring assignment or in a function's parameter list.
- After: They use the same ... syntax but do opposite things. Spread expands an array or object into separate values, like in an array literal or function call. Rest collects the remaining values into an array, like in a function's parameter list or on the left of a destructuring.

**What are rest parameters?**

- Before: A rest parameter, like function sum(...numbers), collects any number of arguments into a real array. It replaces the old arguments object, which is only array-like and isn't available in arrow functions. It must be the last parameter, and you can combine it with regular ones: function log(level, ...messages). Callers can still pass an existing array with spread: sum(...values).
- After: A rest parameter, like function sum(...numbers), collects any number of arguments into a real array. It replaces the old arguments object. It must be the last parameter, and you can combine it with regular ones: function log(level, ...messages).

**How do && and || work beyond true and false?**

- Before: They accept any type and return one of their operands, not necessarily a boolean, and they short-circuit. || returns the first truthy operand, or the last one if none are truthy, so name || 'Guest' sets a fallback. && returns the first falsy operand, or the last one if all are truthy, so user && user.name only reads name when user exists. Once the result is known, the remaining operands aren't evaluated.
- After: They accept any type and return one of their operands, not necessarily a boolean, and they short-circuit. || returns the first truthy operand, so name || 'Guest' sets a fallback. && returns the first falsy operand, so user && user.name only reads name when user exists.

**What's the difference between ?? and ||?**

- Before: The nullish coalescing operator ?? returns the right side only when the left is null or undefined. || returns the right side when the left is any falsy value, including 0, '' and false. So when 0 is valid, like a guest count, guests ?? 10 keeps the 0 while guests || 10 wrongly replaces it with 10. I use ?? for defaults unless I specifically want to replace every falsy value.
- After: ?? returns the right side only when the left is null or undefined. || returns it for any falsy value, including 0, '' and false. So guests ?? 10 keeps a valid 0, while guests || 10 wrongly replaces it with 10.

**What do ||=, &&= and ??= do?**

- Before: They're logical assignment operators (ES2021). a ||= b assigns b only if a is falsy, a ??= b assigns b only if a is null or undefined, and a &&= b assigns b only if a is truthy. For example, options.retries ??= 3 sets a default without overwriting a 0. They're shorthand for a = a || b and the others, except that they skip the assignment when it isn't needed.
- After: They're logical assignment operators. a ||= b assigns b only if a is falsy, a ??= b assigns b only if a is null or undefined, and a &&= b assigns b only if a is truthy. For example, options.retries ??= 3 sets a default without overwriting a 0.

**What is optional chaining?**

- Before: The ?. operator returns undefined if the value before it is null or undefined, instead of throwing a TypeError. user?.address?.street safely reads a nested property that might not exist. It also works with methods, obj.method?.(), and bracket access, arr?.[0], and it pairs well with ??, as in user?.name ?? 'Anonymous'. Don't overuse it: if a value should always exist, an error tells you more than a silent undefined.
- After: The ?. operator returns undefined if the value before it is null or undefined, instead of throwing a TypeError. user?.address?.street safely reads a nested property that might not exist. It pairs well with ??, as in user?.name ?? 'Anonymous'.

**What's the difference between for...of and for...in?**

- Before: for...of loops over the values of an iterable, like an array, string, Set or Map. for...in loops over the enumerable property keys of an object, including inherited ones, and gives them as strings. Avoid for...in on arrays: you get string indexes, and it can include extra properties added to the array or its prototype. Use for...of for arrays and Object.keys or Object.entries for objects.
- After: for...of loops over the values of an iterable, like an array, string, Set or Map. for...in loops over an object's property keys as strings, including inherited ones. Avoid for...in on arrays; use for...of for arrays and Object.keys or Object.entries for objects.

**How do you loop over an object's keys, values or entries?**

- Before: Object.keys(obj) returns an array of keys, Object.values(obj) an array of values and Object.entries(obj) an array of [key, value] pairs. Loop over them with for...of, destructuring the entries: for (const [key, value] of Object.entries(obj)). Because they return arrays, you can also use map and filter, and Object.fromEntries turns entries back into an object.
- After: Object.keys(obj) returns the keys, Object.values(obj) the values and Object.entries(obj) the [key, value] pairs, all as arrays. Loop over them with for...of: for (const [key, value] of Object.entries(obj)).

**What is JSON, and how do you convert between JSON and JavaScript values?**

- Before: JSON is a text format for data, based on JavaScript's object and array syntax, and it's what most web APIs send and receive. JSON.stringify turns a value into a JSON string, and JSON.parse turns a JSON string back into a value. JSON only holds plain data: functions, undefined and symbols are dropped, Dates become strings and class instances become plain objects.
- After: JSON is a text format for data, based on JavaScript's object and array syntax, and it's what most web APIs send and receive. JSON.stringify turns a value into a JSON string, and JSON.parse turns it back. JSON only holds plain data, so functions and undefined are dropped and Dates become strings.

## Sets, Maps & Hash Tables (05-sets-maps-hash-tables.md)

**What are JavaScript's main built-in data structures, and when do you use each?**

- Before: Arrays, objects, Sets and Maps. Use an array for an ordered list where duplicates are allowed and you need index access or array methods. Use an object for a fixed set of named properties, like a record, or for data going to or from JSON. Use a Set when values must be unique and you need fast membership checks. Use a Map for key-value pairs with non-string keys or frequent additions and removals.
- After: Arrays, objects, Sets and Maps. Use an array for an ordered list with index access. Use an object for a record with named properties, or for JSON data. Use a Set when values must be unique and you need fast lookups. Use a Map for key-value pairs with non-string keys or frequent additions and removals.

**What is a Set?**

- Before: A Set is a collection of unique values of any type; adding a value that's already there does nothing. It keeps values in insertion order, is iterable with for...of or forEach, and has no indexes, so set[0] doesn't work. Its main methods are add, has, delete and clear, and size gives the number of values. Checking membership with has is O(1) on average, compared with O(n) for array.includes.
- After: A Set is a collection of unique values; adding a value that's already there does nothing. It keeps insertion order, is iterable with for...of, and has no indexes. Its main methods are add, has, delete and clear, and size gives the count. has is O(1) on average, compared with O(n) for array.includes.

**How do you remove duplicates from an array?**

- Before: Pass it through a Set and spread it back into an array: [...new Set(arr)], or Array.from(new Set(arr)). The Set keeps only unique values, in the order they first appeared, and new Set(arr).size counts them. This works for primitives; objects are compared by reference, so two different objects with the same contents both stay.
- After: Pass it through a Set and spread it back into an array: [...new Set(arr)]. The Set keeps only unique values, in the order they first appeared. This works for primitives; objects are compared by reference, so two different objects with the same contents both stay.

**When would you use a Set instead of an array?**

- Before: When values must be unique, or when you check membership often. set.has(x) is O(1) on average, while array.includes(x) scans the whole array, which adds up inside loops. Typical examples are tracking visited nodes in a graph traversal, or ids you've already seen while deduplicating. If you need indexes, duplicates or an order other than insertion order, stick with an array.
- After: When values must be unique, or when you check membership often. set.has(x) is O(1) on average, while array.includes(x) scans the whole array, which adds up inside loops. A typical example is tracking ids you've already seen. If you need indexes or duplicates, stick with an array.

**What set operations does JavaScript support?**

- Before: As of ES2025, Sets have union (values in either set), intersection (values in both), difference (values in the first but not the second) and symmetricDifference (values in exactly one), each returning a new Set. isSubsetOf, isSupersetOf and isDisjointFrom return booleans; isDisjointFrom is true when the sets share no values. Before these existed, you wrote them with filter and has, like [...a].filter(x => b.has(x)) for an intersection.
- After: Newer JavaScript Sets have union (values in either), intersection (values in both) and difference (values in the first but not the second), each returning a new Set. Older code did it with filter and has, like [...a].filter(x => b.has(x)).

**What is a Map?**

- Before: A Map stores key-value pairs where keys can be any type, including objects, functions and numbers, without converting them to strings. You use set(key, value), get(key), has(key), delete(key) and clear(), and size gives the number of entries. It keeps keys in insertion order, is directly iterable with for...of, and set returns the Map, so calls can be chained.
- After: A Map stores key-value pairs where keys can be any type, including objects and numbers, without converting them to strings. You use set, get, has, delete and clear, and size gives the number of entries. It keeps insertion order and is directly iterable with for...of.

**What's the difference between a Map and an object?**

- Before: Map keys can be any type, while object keys are always strings or symbols, so obj[1] and obj['1'] are the same key. Maps have a size property and are directly iterable, while objects need Object.keys or Object.entries. Maps are optimized for frequent additions and deletions and have no inherited keys, while objects have a prototype that can clash with your keys. Objects are better for fixed records, JSON and methods.
- After: Map keys can be any type, while object keys are always strings or symbols. Maps have a size property and are directly iterable, while objects need Object.keys or Object.entries. Maps handle frequent additions and deletions well and have no inherited keys. Objects are better for fixed records, JSON and methods.

**How do you iterate over a Map or a Set?**

- Before: Both work with for...of. A Map yields [key, value] pairs, so you destructure them: for (const [key, value] of map). Both also have keys(), values(), entries() and forEach. Map's forEach callback receives (value, key, map), and Set's receives (value, value, set), repeating the value so the signature matches Map's.
- After: Both work with for...of. A Map yields [key, value] pairs, so you destructure them: for (const [key, value] of map). Both also have keys(), values(), entries() and forEach.

**What is a WeakMap, and when would you use one?**

- Before: A WeakMap is a Map whose keys must be objects, held weakly: if nothing else references a key, it can be garbage collected along with its value. It isn't iterable and has no size, since entries can disappear at any time. It's useful for attaching private data or a cache to objects, like DOM nodes, without causing memory leaks. WeakSet works the same way for a set of objects.
- After: A WeakMap is a Map whose keys must be objects and are held weakly: if nothing else references a key, it can be garbage collected along with its value. It isn't iterable and has no size. It's useful for attaching extra data or a cache to objects, like DOM nodes, without causing memory leaks.

**What is a hash table?**

- Before: A hash table stores key-value pairs in an array of buckets. A hash function turns each key into an index, so looking up, inserting and deleting take O(1) time on average. When two keys hash to the same index, called a collision, it's handled with chaining (a list in each bucket) or open addressing (probing for another free slot). With many collisions, operations degrade toward O(n).
- After: A hash table stores key-value pairs in an array. A hash function turns each key into an index, so lookups, inserts and deletes take O(1) time on average. When two keys land on the same index, called a collision, it's handled by chaining, which keeps a list at each index. Many collisions slow it toward O(n).

**How do objects and Maps relate to hash tables in JavaScript?**

- Before: Both work as hash tables, with O(1) lookups on average. Objects are fine for simple string keys, but numbers are converted to strings and inherited properties can clash with your keys, which Object.create(null) avoids. Map is the dedicated hash table: any key type, insertion order, a size property and better performance for frequent changes, at a slightly higher memory cost.
- After: Both work as hash tables, with O(1) lookups on average. Objects are fine for simple string keys, but numbers become strings and inherited properties can clash with your keys. Map is the dedicated hash table: any key type, insertion order, a size property and better performance for frequent changes.

**How would you implement a hash table yourself?**

- Before: Use an array of buckets and a hash function that turns a key into a number, for example by combining a string's character codes, then take it modulo the array length to get an index. Each bucket holds a list of [key, value] pairs to handle collisions. get, set and delete hash the key and then search that bucket. When the table gets too full, resize it, usually by doubling, and rehash every entry to keep lookups fast.
- After: Use an array of buckets and a hash function that turns a key into a number, then take it modulo the array length to get an index. Each bucket holds a list of [key, value] pairs to handle collisions. get, set and delete hash the key and then search that bucket. If the table gets too full, resize it and rehash the entries.

**What's the time complexity of common operations on arrays, objects, Sets and Maps?**

- Before: Reading an array element by index is O(1), as are push and pop. Searching an array with includes, indexOf or find is O(n), and shift, unshift and splice are O(n) because elements have to move. Lookups, inserts and deletes on objects, Maps and Sets are O(1) on average. That's why converting an array to a Set or Map before repeated lookups can turn an O(n²) algorithm into O(n).
- After: Reading an array by index and push and pop are O(1). Searching an array with includes or find is O(n), and so are shift and unshift. Lookups, inserts and deletes on objects, Maps and Sets are O(1) on average, so converting an array to a Set before repeated lookups is much faster.

**Do objects keep their keys in order?**

- Before: Yes, objects have a defined order: integer-like keys come first in ascending order, then string keys in the order they were added, then symbols. So { b: 1, 2: 'x', a: 2, 1: 'y' } has the keys '1', '2', 'b', 'a'. If you need strict insertion order for every key, use a Map.
- After: Yes, with a catch: integer-like keys come first in ascending order, then string keys in the order they were added. So { b: 1, 2: 'x', a: 2, 1: 'y' } has the keys '1', '2', 'b', 'a'. If you need strict insertion order for every key, use a Map.

## Numbers, Dates, Intl & Timers (06-numbers-dates-intl-timers.md)

**Why doesn't 0.1 + 0.2 equal 0.3 in JavaScript?**

- Before: All JavaScript numbers are 64-bit floating-point values (IEEE 754), stored in binary. Some decimal fractions, like 0.1, can't be represented exactly in binary, just as 1/3 can't be written exactly in decimal, so small rounding errors appear: 0.1 + 0.2 is 0.30000000000000004. To compare such values, check that their difference is smaller than Number.EPSILON. For money, store amounts as integers in cents.
- After: JavaScript numbers are floating-point values stored in binary, and some decimals like 0.1 can't be stored exactly, just as 1/3 can't be written exactly in decimal. So 0.1 + 0.2 is 0.30000000000000004. For money, store amounts as integers in cents.

**How do Number, parseInt and parseFloat differ when converting strings?**

- Before: Number('42') and the unary plus +'42' convert the whole string and return NaN if any part isn't numeric. Number.parseInt('42px', 10) and Number.parseFloat('2.5rem') read a number from the start of the string and stop at the first invalid character, so they're useful for values with units. Always pass the radix, 10, to parseInt.
- After: Number('42') and the unary plus +'42' convert the whole string and return NaN if any part isn't numeric. parseInt('42px', 10) and parseFloat('2.5rem') read a number from the start and stop at the first invalid character, so they're useful for values with units.

**What is NaN, and how do you check for it?**

- Before: NaN means "Not a Number": the result of an invalid numeric operation, like Number('abc') or 0 / 0. Its type is still 'number', and it's the only value that isn't equal to itself, so NaN === NaN is false. Use Number.isNaN(x) to check for it. The older global isNaN converts its argument first, so isNaN('abc') is true even though 'abc' isn't NaN.
- After: NaN means "Not a Number": the result of an invalid numeric operation, like Number('abc') or 0 / 0. Its type is still 'number', and it's the only value not equal to itself, so NaN === NaN is false. Use Number.isNaN(x) to check for it.

**How do you check whether a value is a valid number or an integer?**

- Before: Number.isFinite(x) returns true only for real numbers, excluding NaN, Infinity and anything that isn't a number, which makes it the best general check. Number.isInteger(x) checks for whole numbers. Neither converts its argument, so Number.isFinite('5') is false: convert user input first, then check it.
- After: Number.isFinite(x) returns true only for real numbers, excluding NaN and Infinity, which makes it a good general check. Number.isInteger(x) checks for whole numbers. Neither converts its argument, so Number.isFinite('5') is false: convert user input first, then check it.

**How do you round to a set number of decimal places?**

- Before: num.toFixed(2) rounds to two decimals but returns a string, so convert it back with + or Number() if you need to keep calculating: +num.toFixed(2). For display, Intl.NumberFormat with maximumFractionDigits is better, since it also handles locale formatting. toFixed can round unexpectedly on values like 1.005, because of floating-point representation.
- After: num.toFixed(2) rounds to two decimals but returns a string, so convert it back with + or Number() if you need to keep calculating: +num.toFixed(2). For display, Intl.NumberFormat is also a good option because it handles locale formatting.

**How do you generate a random integer in a range?**

- Before: Math.random() returns a float from 0 up to but not including 1. For an integer from min to max inclusive: Math.floor(Math.random() * (max - min + 1)) + min, so a dice roll is Math.floor(Math.random() * 6) + 1. Math.random isn't cryptographically secure, so use crypto.getRandomValues or crypto.randomUUID for tokens and ids.
- After: Math.random() returns a float from 0 up to but not including 1. For an integer from min to max inclusive: Math.floor(Math.random() * (max - min + 1)) + min, so a dice roll is Math.floor(Math.random() * 6) + 1. Math.random isn't secure, so don't use it for tokens or passwords.

**What are some common Math methods?**

- Before: Math.max and Math.min return the largest and smallest of their arguments, so use spread for arrays: Math.max(...nums). Math.sqrt returns a square root (the same as x ** 0.5), Math.abs an absolute value and Math.pow a power (the same as **), and Math.PI is pi. Note that Math.max() with no arguments returns -Infinity.
- After: Math.max and Math.min return the largest and smallest of their arguments, so use spread for arrays: Math.max(...nums). Math.sqrt returns a square root, Math.abs an absolute value, Math.pow a power (the same as **), and Math.PI is pi.

**What does the remainder operator % do, and what is it used for?**

- Before: a % b returns the remainder after dividing a by b, so 7 % 3 is 1. Common uses are checking whether a number is even (n % 2 === 0), doing something every nth iteration (i % 3 === 0) and wrapping an index around an array (i % arr.length). The result takes the sign of the left operand, so -7 % 3 is -1.
- After: a % b returns the remainder after dividing a by b, so 7 % 3 is 1. Common uses are checking whether a number is even (n % 2 === 0), doing something every nth iteration (i % 3 === 0) and wrapping an index around an array (i % arr.length).

**What is the largest safe integer, and what is BigInt for?**

- Before: Number.MAX_SAFE_INTEGER is 2^53 - 1, about 9 quadrillion. Above it, regular numbers lose precision and integers can't be represented exactly. BigInt represents integers of any size. You create one by adding n, like 123n, or with BigInt(value). It's used for things like very large database ids, high-precision timestamps and cryptography.
- After: Number.MAX_SAFE_INTEGER is 2^53 - 1, about 9 quadrillion. Above it, regular numbers lose precision. BigInt represents integers of any size. You create one by adding n, like 123n, or with BigInt(value). It's used for very large ids and similar values.

**What are the limitations of BigInt?**

- Before: You can't mix BigInts and regular numbers in arithmetic without converting one first; 10n + 1 throws a TypeError. Math methods don't accept BigInts. Division truncates, so 11n / 3n is 3n. Comparisons work across the types: 10n > 5 is true and 10n == 10 is true, but 10n === 10 is false because the types differ.
- After: You can't mix BigInts and regular numbers in arithmetic without converting one first; 10n + 1 throws a TypeError. Math methods don't accept BigInts, and division drops the decimal part, so 11n / 3n is 3n. Also 10n == 10 is true, but 10n === 10 is false because the types differ.

**How do you create a Date?**

- Before: new Date() gives the current date and time. You can also pass a date string, like new Date('2025-08-02'); separate parts, like new Date(2025, 7, 2, 18, 5); or a timestamp in milliseconds since January 1, 1970 UTC (the Unix epoch). Date.now() returns the current timestamp as a number. ISO strings are the most reliable format to parse; other formats can vary between browsers.
- After: new Date() gives the current date and time. You can also pass a date string, like new Date('2025-08-02'); separate parts, like new Date(2025, 7, 2); or a timestamp in milliseconds since 1970. Date.now() returns the current timestamp. ISO strings are the most reliable format to parse.

**What are the common gotchas with JavaScript dates?**

- Before: Months are zero-based, so January is 0 and December is 11, while days of the month start at 1. getDay returns the day of the week (0 is Sunday), not the day of the month, which is getDate. Dates are mutable, so setters change the original object. And ISO dates without a time are parsed as UTC while date-times are parsed as local time, which causes off-by-one-day bugs.
- After: Months are zero-based, so January is 0 and December is 11, while days of the month start at 1. getDay returns the day of the week, not the day of the month, which is getDate. Dates are also mutable, so setters change the original object.

**How do you read parts of a date, or convert it to a string or a number?**

- Before: getFullYear, getMonth (zero-based), getDate (day of the month), getDay (day of the week), getHours and so on read the parts in local time, and each has a getUTC version. toISOString returns an ISO 8601 string in UTC, the standard format for storing and sending dates. getTime(), or putting + in front of a date, returns its timestamp in milliseconds.
- After: getFullYear, getMonth (zero-based), getDate (day of the month), getDay (day of the week) and getHours read the parts of a date. toISOString returns a standard ISO string in UTC, a good format for storing and sending dates. getTime() returns the timestamp in milliseconds.

**How do you calculate the number of days between two dates?**

- Before: Subtracting two dates gives the difference in milliseconds, so divide by the milliseconds in a day: Math.round(Math.abs(date2 - date1) / (1000 * 60 * 60 * 24)). Rounding absorbs daylight saving shifts. For more complex date math, a library like date-fns or the newer Temporal API is more reliable.
- After: Subtracting two dates gives the difference in milliseconds, so divide by the milliseconds in a day: Math.round(Math.abs(date2 - date1) / (1000 * 60 * 60 * 24)). For more complex date math, a library like date-fns is more reliable.

**What is the Intl API?**

- Before: Intl is the built-in internationalization API for formatting values according to a locale's conventions. Intl.DateTimeFormat formats dates and Intl.NumberFormat formats numbers, currencies, percentages and units; there are also RelativeTimeFormat, PluralRules and Collator. You pass a locale like 'en-US' or 'de-DE', or navigator.language for the browser's, plus an options object.
- After: Intl is the built-in internationalization API for formatting values the way a locale expects. Intl.DateTimeFormat formats dates and Intl.NumberFormat formats numbers, currencies and percentages. You pass a locale like 'en-US' or 'de-DE', plus an options object.

**How do you format a number as currency or with units using Intl?**

- Before: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(1234.5) gives '$1,234.50'. The style can be 'decimal', 'currency', 'percent' or 'unit' (with a unit like 'kilometer-per-hour'), only one at a time. The useGrouping option turns separators like commas on or off, and minimumFractionDigits and maximumFractionDigits control the decimals.
- After: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(1234.5) gives '$1,234.50'. The style can also be 'decimal', 'percent' or 'unit', and minimumFractionDigits and maximumFractionDigits control the decimals.

**What's the difference between setTimeout and setInterval?**

- Before: setTimeout(fn, delay) runs a function once after a delay in milliseconds, and setInterval(fn, delay) runs it repeatedly, every delay milliseconds. Both return an id that you pass to clearTimeout or clearInterval to cancel them, and any arguments after the delay are passed to the function. The delay is a minimum, not a guarantee: the callback only runs once the call stack is free.
- After: setTimeout(fn, delay) runs a function once after a delay in milliseconds, and setInterval(fn, delay) runs it repeatedly, every delay milliseconds. Both return an id that you pass to clearTimeout or clearInterval to cancel them. The delay is a minimum, not a guarantee.

**Why should you clear timers, and when?**

- Before: A timer keeps its callback, and everything the callback references, in memory until it fires or is cleared. Forgetting to clear an interval when a component unmounts or the user leaves a view causes memory leaks and callbacks that run against things that no longer exist. In React, clear timers in the cleanup function returned from useEffect.
- After: A timer keeps its callback, and everything it references, in memory until it fires or is cleared. Forgetting to clear an interval when a component unmounts causes memory leaks and callbacks that run on things that no longer exist. In React, clear timers in the useEffect cleanup.

## How JavaScript Runs (07-how-javascript-runs.md)

**What is a JavaScript engine, and what are its main parts?**

- Before: The engine is the program that runs JavaScript code, like V8 in Chrome and Node.js, SpiderMonkey in Firefox or JavaScriptCore in Safari. Its two main parts are the call stack, where code is executed, and the heap, an unstructured pool of memory where objects are stored. The engine parses, compiles and runs code, and handles garbage collection.
- After: The engine is the program that runs JavaScript, like V8 in Chrome and Node.js. Its two main parts are the call stack, where code is executed, and the heap, where objects are stored. It also handles garbage collection.

**Is JavaScript interpreted or compiled?**

- Before: Modern engines use just-in-time (JIT) compilation. The code is parsed into an abstract syntax tree, quickly compiled to bytecode or unoptimized machine code and run straight away. While it runs, the engine watches which functions run often and recompiles them into optimized machine code in the background, falling back if its assumptions, like a variable's type, turn out to be wrong. That's much faster than pure interpretation.
- After: It's a mix of both, called just-in-time (JIT) compilation. The engine, like V8 in Chrome, compiles the code right before running it instead of ahead of time. It also speeds up the parts that run often, so it's faster than interpreting line by line.

**What's the difference between the JavaScript engine and the runtime?**

- Before: The engine only executes JavaScript. The runtime is the environment around it: in a browser, that's the engine plus Web APIs like the DOM, fetch and timers, plus the task queues and the event loop. Node.js is a different runtime with the same V8 engine, but with APIs for files, networking and processes instead of the DOM. That's why document exists in the browser but not in Node.
- After: The engine only executes JavaScript. The runtime is the environment around it: in a browser, the engine plus Web APIs like the DOM, fetch and timers, and the event loop. Node.js has the same V8 engine but different APIs, which is why document exists in the browser but not in Node.

**What is an execution context?**

- Before: An execution context is the environment a piece of code runs in. It holds the variable environment (variables and function declarations), the scope chain and the value of this. The global execution context is created first, for top-level code, and every function call creates a new one. Arrow functions don't get their own this or arguments; they use their parent's.
- After: An execution context is the environment a piece of code runs in. It holds the variables, the scope chain and the value of this. The global one is created first, and every function call creates a new one.

**What is the call stack?**

- Before: The call stack tracks where the program is during execution. Each function call pushes a new execution context on top, and when the function returns, it's popped off and execution continues in the context below. JavaScript has a single call stack, so it does one thing at a time. Infinite recursion keeps pushing until the stack overflows, throwing "Maximum call stack size exceeded".
- After: The call stack tracks where the program is. Each function call is pushed on top, and when the function returns it's popped off. JavaScript has one call stack, so it does one thing at a time, and infinite recursion overflows it.

**What is a stack overflow, and how do you avoid one?**

- Before: A stack overflow happens when the call stack grows past its limit, almost always from recursion that never reaches its base case. JavaScript throws RangeError: Maximum call stack size exceeded. For example, function f() { f() } overflows on its first call. Make sure every recursive path moves toward a base case, and for very deep inputs use a loop or an explicit stack instead of recursion.
- After: A stack overflow happens when the call stack grows past its limit, almost always from recursion that never reaches its base case. JavaScript throws "Maximum call stack size exceeded". The fix is to make sure every recursive path moves toward a base case.

**What does it mean that JavaScript is single-threaded but non-blocking?**

- Before: JavaScript runs on a single thread with one call stack, so only one piece of code executes at a time. It stays non-blocking because slow work, like network requests and timers, is handed to the runtime (Web APIs in the browser, libuv in Node), which does it in the background. When the work finishes, its callback is queued, and the event loop runs it once the call stack is empty.
- After: JavaScript has one thread and one call stack, so it runs one piece of code at a time. It stays non-blocking because slow work like network requests and timers is handed to the browser or Node. When it finishes, the event loop runs its callback once the stack is empty.

**How do primitives and objects differ in memory?**

- Before: A variable holding a primitive holds the value itself, so copying the variable copies the value and the two are independent. A variable holding an object holds a reference to it, and the object lives in the heap. Copying the variable copies the reference, so both variables point to the same object and a change through one shows up through the other. That's also why === compares objects by reference, not by contents.
- After: A variable holding a primitive holds the value itself, so copies are independent. A variable holding an object holds a reference to it, so copying the variable gives two names for the same object. That's why === compares objects by reference, not contents.

**Is JavaScript pass-by-value or pass-by-reference?**

- Before: JavaScript is always pass-by-value. For objects, the value that's passed is a reference to the object, sometimes called call-by-sharing. So if a function changes a property of an object it received, the caller sees the change, because both point to the same object. But if the function reassigns its parameter to a new object, the caller's variable is unaffected, which wouldn't be true with real pass-by-reference.
- After: JavaScript is always pass-by-value, but for objects the value passed is a reference. So if a function changes a property of an object it received, the caller sees it. If the function reassigns its parameter to a new object, the caller's variable is unaffected.

**What's the difference between a shallow copy and a deep copy?**

- Before: A shallow copy creates a new top-level object, but nested objects and arrays are still shared with the original, so changing a nested value changes both. Spread, Object.assign, slice and Array.from all make shallow copies. A deep copy duplicates everything, all the way down; use structuredClone for that. JSON.parse(JSON.stringify(obj)) also works for plain data but loses Dates, Maps, undefined and functions.
- After: A shallow copy makes a new top-level object, but nested objects are still shared with the original. Spread and slice make shallow copies. A deep copy duplicates everything all the way down; use structuredClone for that.

**How does garbage collection work in JavaScript?**

- Before: Engines use a mark-and-sweep algorithm. Starting from the roots, like global variables and the current call stack, the garbage collector marks every object it can reach by following references. Anything left unmarked is unreachable, so it's swept and its memory freed. V8 also uses generations: new objects are collected often and cheaply, and long-lived ones move to an old generation that's collected less often.
- After: Engines use mark-and-sweep. Starting from roots like global variables, the garbage collector marks every object it can reach. Anything unmarked is unreachable, so its memory is freed.

**What is a memory leak in JavaScript, and what causes one?**

- Before: A memory leak is memory that's no longer needed but can't be freed, because something still references it. Common causes are event listeners that are never removed, timers and intervals that are never cleared, objects kept in global variables or caches that only grow, references to DOM nodes that were removed from the page, and closures that hold on to large objects they don't need.
- After: A memory leak is memory that's no longer needed but can't be freed because something still references it. Common causes are event listeners never removed, timers never cleared, and global variables or caches that keep growing.

**How do you prevent and find memory leaks?**

- Before: Remove event listeners and clear timers when they're no longer needed, for example in a React useEffect cleanup. Avoid storing data globally, and use a WeakMap or WeakSet for caches keyed by objects. To find leaks, take heap snapshots in Chrome DevTools' Memory panel before and after repeating an action, and look for objects whose count keeps growing.
- After: Remove event listeners and clear timers when you're done, for example in a React useEffect cleanup, and avoid growing global data. To find leaks, take heap snapshots in Chrome DevTools' Memory panel and look for objects that keep growing.

**Why do closures affect memory?**

- Before: A closure keeps a reference to the variables of the scope it was created in. As long as the function is reachable, for example as an event listener or a stored callback, those variables can't be garbage collected, even after the outer function has returned. That's usually what you want, but a long-lived closure that captures a large object it doesn't need causes a leak.
- After: A closure keeps a reference to the variables of the scope it was created in. While the function is reachable, those variables can't be garbage collected. That's usually what you want, but a long-lived closure holding a large object it doesn't need causes a leak.

## Scope, Hoisting & this (08-scope-hoisting-this.md)

**What is scope, and what kinds of scope does JavaScript have?**

- Before: Scope determines where a variable can be accessed. JavaScript has global scope, for variables declared outside any function or block; function scope, for variables declared inside a function; and block scope, for let and const declared inside curly braces, like an if block or a loop. var ignores block scope and is only function-scoped. ES modules also have their own module scope.
- After: Scope determines where a variable can be accessed. JavaScript has global scope, function scope for variables inside a function, and block scope for let and const inside curly braces. var ignores block scope.

**What is lexical scoping?**

- Before: Lexical scoping means a variable's scope is determined by where it's written in the code, not where a function is called from. An inner function can access the variables of the functions and blocks that contain it in the source. This is what makes closures possible: a function keeps access to the scope where it was defined, wherever it's called later.
- After: Lexical scoping means a variable's scope is decided by where it's written in the code, not where the function is called. An inner function can use the variables of the functions around it. This is what makes closures possible.

**What is the scope chain?**

- Before: When code uses a variable, the engine looks for it in the current scope first, then the parent scope, then that scope's parent, up to the global scope. That sequence is the scope chain. If the variable isn't found anywhere, a ReferenceError is thrown. Lookups only go outward: a parent scope can't see variables declared in a child scope.
- After: When code uses a variable, the engine looks in the current scope, then the parent scope, and so on up to global. That's the scope chain. If it isn't found, you get a ReferenceError. Lookups only go outward, never into a child scope.

**What is hoisting?**

- Before: Hoisting is how declarations become available before the line where they're written. Before running a scope's code, the engine sets up all its declarations. Function declarations are fully hoisted and can be called before they appear. var is hoisted and initialized to undefined. let, const and class are hoisted too, but left uninitialized, so accessing them early throws a ReferenceError.
- After: Hoisting means declarations are available before the line where they're written. Function declarations can be called early, and var is hoisted as undefined. let and const are hoisted too, but reading them early throws a ReferenceError.

**How does hoisting differ for function declarations, var, let, const and function expressions?**

- Before: Function declarations are hoisted with their full definition. var is hoisted as undefined, so reading it early gives undefined instead of an error. let, const and class are hoisted but sit in the temporal dead zone until their line runs. Function expressions and arrow functions follow the rules of the variable holding them: with var, calling one early throws "is not a function"; with let or const, it throws a ReferenceError.
- After: Function declarations are hoisted with their full definition. var is hoisted as undefined, so reading it early gives undefined. let and const are hoisted but throw a ReferenceError until their line runs. Function expressions follow the rules of the variable holding them.

**What is the temporal dead zone?**

- Before: The temporal dead zone is the time between the start of a scope and the line where a let, const or class is declared. The variable exists, because it's hoisted, but accessing it during that time throws a ReferenceError. It exists to catch bugs: using a variable before its declaration is almost always a mistake, and var hides that mistake by returning undefined.
- After: The stretch of a block between its start and a let/const declaration. Reading the variable there throws a ReferenceError instead of returning undefined.

**Why should you avoid var?**

- Before: var is function-scoped, not block-scoped, so a var declared in a loop or if block leaks out of it. It can be redeclared in the same scope without an error, and it's hoisted as undefined, which hides bugs from using variables too early. A top-level var in a script also becomes a property of the global window object. let and const fix all of these.
- After: var is function-scoped, so a var in a loop or if block leaks out of it. It can be redeclared without an error, and it's hoisted as undefined, which hides bugs from using a variable too early. let and const fix these.

**What is this in different contexts?**

- Before: In a method call, obj.method(), this is obj. In a plain function call, it's undefined in strict mode and the global object otherwise. In an arrow function, it's inherited from the surrounding scope. In a constructor or class called with new, it's the new instance. In a DOM event listener written as a regular function, it's the element the listener is attached to. call, apply and bind set it explicitly.
- After: In a method call, obj.method(), this is obj. In a plain function call, it's undefined in strict mode. In an arrow function, it comes from the surrounding scope. In a class or constructor called with new, it's the new instance.

**Why does a method lose its this when you pass it as a callback?**

- Before: this is set by how a function is called, not where it's defined. When you pass obj.method as a callback, like setTimeout(obj.method, 100) or addEventListener('click', obj.method), only the function is passed, and it's later called without obj, so this is no longer obj. Fix it by binding it, obj.method.bind(obj), or wrapping it in an arrow function, () => obj.method().
- After: this is set by how a function is called, not where it's defined. When you pass obj.method as a callback, it's later called without obj, so this is lost. Fix it with obj.method.bind(obj) or an arrow function, () => obj.method().

**Why shouldn't you use an arrow function as an object method?**

- Before: Arrow functions don't have their own this; they take it from the surrounding scope, which for an object literal is the scope the object is written in, not the object. So this.name inside an arrow-function method won't refer to the object. Use regular method syntax for methods, and arrow functions for callbacks inside methods, where inheriting the method's this is exactly what you want.
- After: Arrow functions don't have their own this; they take it from the surrounding scope, not from the object. So this.name inside an arrow-function method won't refer to the object. Use regular method syntax for methods.

**What's the difference between call, apply and bind?**

- Before: All three set the value of this for a function. call invokes the function immediately, with this and the arguments listed individually: fn.call(obj, a, b). apply also invokes it immediately, but takes the arguments as an array: fn.apply(obj, [a, b]). bind doesn't invoke the function; it returns a new function with this permanently set, plus any arguments you preset. A classic use of call is borrowing a method from another object: Array.prototype.slice.call(arrayLike).
- After: All three set the value of this for a function. call invokes the function immediately with arguments listed one by one: fn.call(obj, a, b). apply is the same but takes an array: fn.apply(obj, [a, b]). bind doesn't invoke it; it returns a new function with this fixed.

**When do you use bind in practice?**

- Before: Mostly to keep this correct when passing a method as a callback, such as an event handler in a class: button.addEventListener('click', this.handleClick.bind(this)). It's also used for partial application, presetting arguments: const addVAT = addTax.bind(null, 0.23). Arrow functions have replaced many uses of bind, since they take this from their surroundings.
- After: Mostly to keep this correct when passing a method as a callback, like an event handler in a class: button.addEventListener('click', this.handleClick.bind(this)). Arrow functions have replaced many uses of bind.

**What is the global object?**

- Before: The global object holds globally available values: window in browsers, global in Node.js, and globalThis in both. Top-level var and function declarations in a script become properties on it; let, const and anything inside an ES module don't. Avoid adding to it, since globals can clash between scripts and stay in memory for as long as the page is open.
- After: The global object holds globally available values: window in browsers, global in Node.js, and globalThis in both. Top-level var and function declarations in a script become properties on it. Avoid adding to it, since globals can clash between scripts.

## Functions, Closures & Functional Programming (09-functions-closures-functional-programming.md)

**What does it mean that functions are first-class in JavaScript?**

- Before: Functions are treated as values, just like numbers or objects. You can store them in variables, pass them as arguments, return them from other functions and keep them in arrays or objects. Functions are actually objects, so they can even have properties and methods of their own, like call and bind. First-class functions are what make higher-order functions and callbacks possible.
- After: Functions are treated as values, like numbers or objects. You can store them in variables, pass them as arguments and return them from other functions. That's what makes callbacks and higher-order functions possible.

**What is a higher-order function?**

- Before: A higher-order function takes a function as an argument, returns a function, or both. Array methods like map and filter, addEventListener and setTimeout all take callbacks, and a function that returns a configured function is also higher-order. First-class functions are the language feature; higher-order functions are what that feature lets you write.
- After: A higher-order function takes a function as an argument, returns a function, or both. Array methods like map and filter are examples, and so is setTimeout, since it takes a callback.

**What is a callback function, and why are callbacks useful?**

- Before: A callback is a function passed into another function to be called later, either synchronously, like the function you pass to map, or asynchronously, like a click handler or a setTimeout callback. Callbacks let you split code into reusable pieces and create abstraction: map handles the looping, and you only supply what happens to each element. They were also the original way to handle async results, before promises.
- After: A callback is a function passed into another function to be called later. It can run right away, like the function you pass to map, or later, like a click handler. Callbacks let you reuse logic: map handles the looping, and you supply what happens to each element.

**How do default parameters work?**

- Before: You set a default in the parameter list, function greet(name = 'Guest'), and it's used when the argument is missing or explicitly undefined, but not when it's null. Defaults can be expressions and can use earlier parameters, like function price(base, tax = base * 0.1). Before ES6, you had to check inside the function: name = name === undefined ? 'Guest' : name.
- After: You set a default in the parameter list, function greet(name = 'Guest'). It's used when the argument is missing or undefined, but not when it's null. Defaults can use earlier parameters, like function price(base, tax = base * 0.1).

**Why would you write a function that returns another function?**

- Before: The returned function keeps access to the outer function's variables through a closure, so you can configure it once and call it many times. For example, const greeter = greeting => name => `${greeting}, ${name}` lets you create const sayHello = greeter('Hello') and reuse it. This is sometimes called a function factory, and it's the basis of partial application, currying and many middleware patterns.
- After: The returned function remembers the outer function's variables through a closure, so you configure it once and reuse it. For example, const greeter = greeting => name => `${greeting}, ${name}` lets you create sayHello = greeter('Hello'). It's called a function factory.

**How do arrow functions differ from regular functions?**

- Before: Arrow functions have a shorter syntax and can return a value implicitly: const double = n => n * 2. They don't have their own this, so they use the this of the surrounding scope, and they have no arguments object. They also can't be used as constructors with new. That makes them ideal for callbacks, and a poor choice for object methods or constructors, where you need a function with its own this.
- After: Arrow functions have a shorter syntax, like const double = n => n * 2. They don't have their own this, using the one from the surrounding scope, and they can't be used as constructors. That makes them great for callbacks and a poor choice for object methods.

**What is a closure?**

- Before: A closure is a function together with the variables from the scope where it was created. The function keeps access to those variables even after the outer function has returned and its execution context is gone. For example, a createCounter function can return an inner function that increments a private count variable, and every call keeps updating that same count.
- After: A closure is a function together with the variables from the scope where it was created. It keeps access to them even after the outer function has returned. For example, a createCounter function can return an inner function that keeps updating its own private count.

**How does a closure work when one function returns another?**

- Before: When the outer function runs, its local variables live in its variable environment. When it returns the inner function, its execution context is popped off the call stack, but the inner function still holds a reference to that environment, so it can read and update those variables whenever it's called later. Each call to the outer function creates a fresh environment, so each returned function has its own private state.
- After: When the outer function returns the inner one, its call is finished, but the inner function still holds a reference to the outer variables, so it can use them whenever it's called later. Each call to the outer function creates fresh variables, so each returned function has its own private state.

**How would you use a closure to keep data private, such as a counter or a bank balance?**

- Before: Keep the data in a local variable of an outer function and return only the functions that may touch it. For example, function createAccount(start) { let balance = start; return { deposit(n) { balance += n; return balance; }, getBalance() { return balance; } }; }. Outside code can call deposit and getBalance, but account.balance is undefined. The balance is preserved between calls because the returned methods still reference it. Classes with # private fields give the same privacy.
- After: Keep the data in a local variable of an outer function and return only the functions that may touch it. For example, function createAccount(start) { let balance = start; return { deposit(n) { balance += n; return balance; } }; }. Outside code can call deposit, but can't read balance directly.

**What are closures used for in practice?**

- Before: Data privacy, by keeping state in a variable only an inner function can reach, as in counters or the old module pattern. Function factories and partial application, where a returned function remembers its configuration. Callbacks and event handlers, which remember their surrounding variables when they run later. Memoization, where a cache lives in the closure. React hooks also rely on closures, which is why stale closures are a common bug.
- After: Data privacy, like a counter only its inner functions can change. Function factories, where a returned function remembers its setup. And callbacks and event handlers, which remember the variables around them when they run later.

**What is an IIFE, and why was it used?**

- Before: An Immediately Invoked Function Expression is a function that runs as soon as it's defined: (function () { ... })(). It was used to create a private scope, so variables inside didn't leak into the global scope, which was the basis of the module pattern. Today, block-scoped let and const and ES modules give the same isolation, so IIFEs are rare, though an async IIFE is still used to run await where top-level await isn't available.
- After: An Immediately Invoked Function Expression is a function that runs as soon as it's defined: (function () { ... })(). It was used to create a private scope so variables didn't leak into the global scope. Today let, const and modules do that job, so IIFEs are rare.

**What is partial application?**

- Before: Partial application creates a new function by presetting some of an existing function's arguments. For example, const addVAT = addTax.bind(null, 0.23) gives a function that only needs the amount. You can do the same with a closure: const addVAT = value => addTax(0.23, value). It makes specialized functions from general ones without duplicating code.
- After: Partial application creates a new function by presetting some of an existing function's arguments. For example, const addVAT = addTax.bind(null, 0.23) gives a function that only needs the amount. It makes specialized functions from general ones.

**What is currying?**

- Before: Currying turns a function that takes several arguments into a chain of functions that each take one: add(a, b) becomes add(a)(b). Each call returns a function waiting for the next argument and uses a closure to remember the earlier ones. It makes partial application easy, like const add5 = add(5), and produces small reusable pieces for function composition.
- After: Currying turns a function that takes several arguments into a chain of functions that each take one: add(a, b) becomes add(a)(b). Each call returns a function that remembers the earlier arguments through a closure. It makes presetting arguments easy, like const add5 = add(5).

**What's the difference between currying and partial application?**

- Before: Currying turns a function of several arguments into a chain of one-argument functions: add(1)(2)(3). Partial application fixes some arguments of a function and returns a function that takes the rest, in one call or several: const add10 = add.bind(null, 10). Currying always produces unary functions, while partial application can fix any number of arguments at once. Both rely on closures, and a curried function makes partial application easy.
- After: Currying turns a function into a chain of one-argument functions: add(1)(2)(3). Partial application presets some arguments and returns a function that takes the rest: add.bind(null, 10). Both rely on closures.

**What are the programming paradigms JavaScript supports?**

- Before: JavaScript is multi-paradigm. Procedural programming organizes code as a sequence of steps and functions. Object-oriented programming models data as objects, using prototypes or classes. Functional programming builds programs from pure functions and immutable data, which first-class functions make possible. Most real codebases mix them, as React does by combining function components with immutable state.
- After: JavaScript is multi-paradigm. Procedural code is a sequence of steps and functions. Object-oriented code models data as objects, using prototypes or classes. Functional code uses pure functions and immutable data. Most real codebases mix them.

**What's the difference between imperative and declarative programming?**

- Before: Imperative code tells the computer how to do something, step by step, like a for loop that pushes doubled values into a new array. Declarative code describes what you want and leaves the steps to an abstraction, like arr.map(n => n * 2). Declarative code is usually shorter and easier to reason about. React is declarative: you describe the UI for a given state, and React works out how to update the DOM.
- After: Imperative code tells the computer how to do something step by step, like a for loop that pushes doubled values into a new array. Declarative code describes what you want, like arr.map(n => n * 2). React is declarative: you describe the UI and React updates the DOM.

**What is functional programming?**

- Before: Functional programming is a declarative paradigm built around pure functions, immutable data and avoiding side effects. Instead of changing state step by step, you transform data by passing it through functions, like chaining map, filter and reduce. Code written this way is easier to test and reason about, since a function's output depends only on its input. React leans on these ideas, for example by treating state as immutable.
- After: Functional programming builds programs from pure functions, immutable data and no side effects. Instead of changing state step by step, you transform data by chaining functions like map, filter and reduce. It's easier to test, since output depends only on input.

**What is a pure function?**

- Before: A pure function always returns the same output for the same input and has no side effects: it doesn't change anything outside itself, like outside variables, its own arguments, the DOM or the console. That makes it predictable and easy to test. To make a function pure, pass in everything it needs as arguments, don't mutate the inputs and return new values instead.
- After: A pure function always returns the same output for the same input and has no side effects, meaning it doesn't change anything outside itself. That makes it predictable and easy to test. To keep a function pure, don't mutate its inputs; return new values instead.

**What are side effects?**

- Before: A side effect is anything a function does besides returning a value: changing a variable outside its scope, mutating an argument, updating the DOM, logging, making an HTTP request or writing to storage. Programs need side effects to be useful, so the goal isn't to remove them but to isolate them, keeping most logic pure and pushing effects to the edges, as useEffect does in React.
- After: A side effect is anything a function does besides returning a value, like changing an outside variable, updating the DOM, logging or making an HTTP request. Programs need them, so the goal is to keep most logic pure and isolate the effects, as useEffect does in React.

**What is immutability, and how do you work with immutable data in JavaScript?**

- Before: Immutability means never changing data in place; you create an updated copy instead. In JavaScript that means spread for objects and arrays, { ...user, name } and [...items, newItem]; non-mutating methods like map, filter, toSorted and with; and Object.freeze to enforce it, though freeze is shallow. Immutable updates make changes easy to detect by comparing references, which is how React knows when to re-render.
- After: Immutability means never changing data in place; you create an updated copy instead. In JavaScript you use spread, { ...user, name } and [...items, newItem], or non-mutating methods like map and filter. React detects changes by comparing references, so it relies on this.

## OOP Principles & Prototypes (10-oop-principles-prototypes.md)

**What is object-oriented programming?**

- Before: OOP is a paradigm that organizes code around objects, which bundle data (properties) with the behavior that works on that data (methods). Objects can model real-world things, like a user or a bank account, or app concepts, like a router. The goal is code that's organized, reusable and easier to maintain as it grows, by giving each object a clear responsibility and a public interface.
- After: OOP organizes code around objects, which bundle data (properties) with the behavior that works on it (methods). Objects can model things like a user or a bank account. It keeps code organized and reusable as it grows.

**What are the four principles of OOP?**

- Before: Abstraction: hide complex details and expose only what's needed. Encapsulation: keep an object's internal state private and allow changes only through its methods. Inheritance: let a child class reuse the properties and methods of a parent class. Polymorphism: let different classes respond to the same method call in their own way, for example a child overriding a parent's method.
- After: Abstraction: hide complex details and expose only what's needed. Encapsulation: keep internal state private and change it only through methods. Inheritance: a child class reuses a parent's properties and methods. Polymorphism: different classes respond to the same method call in their own way.

**What is abstraction?**

- Before: Abstraction means hiding implementation details behind a simple interface, so you can use something without knowing how it works. You call addEventListener or fetch without knowing how the browser implements them. In your own code, a well-designed class exposes a few clear methods and hides the logic behind them, which makes it easier to use and to change later.
- After: Abstraction means hiding implementation details behind a simple interface, so you can use something without knowing how it works. You call fetch without knowing how the browser does it. A good class exposes a few clear methods and hides the logic behind them.

**What is encapsulation, and why does it matter?**

- Before: Encapsulation keeps an object's internal data and helper methods private and exposes a public interface for working with it. Outside code can't set internal state directly, so it can't put the object into an invalid state, and you can change the internals later without breaking code that uses the object. In JavaScript classes, you make fields and methods private with the # prefix.
- After: Encapsulation keeps an object's internal data private and exposes a public interface for working with it. Outside code can't put the object into an invalid state, and you can change the internals later without breaking users. In JavaScript classes, # makes a field private.

**What is inheritance?**

- Before: Inheritance lets a child class reuse the properties and methods of a parent class and add or change its own. For example, a Student class could extend a Person class and add a course. It keeps code DRY, but deep inheritance chains become rigid, which is why many developers favor composition, building objects from smaller pieces, over inheritance.
- After: Inheritance lets a child class reuse the properties and methods of a parent class and add its own. For example, Student extends Person and adds a course. It keeps code DRY, but deep chains get rigid, so many developers prefer composition.

**What is polymorphism?**

- Before: Polymorphism means different objects can respond to the same method call in their own way. Most often, a child class overrides a method it inherited from its parent: an Animal class has speak(), and Dog and Cat each implement it differently. Code that calls animal.speak() works with any of them without checking which type it has.
- After: Polymorphism means different objects respond to the same method call in their own way. For example, Animal has speak(), and Dog and Cat each implement it differently. Code that calls animal.speak() works with any of them.

**How do classical and prototypal inheritance differ?**

- Before: In classical OOP, like Java, classes are blueprints and objects are instances built from them, with behavior defined in a class hierarchy. In JavaScript, objects are linked to a prototype object and delegate to it: when a property or method isn't found on the object, JavaScript looks it up on the prototype. Methods aren't copied into instances; they're shared. ES6 classes are syntax on top of this prototype system.
- After: In classical OOP, like Java, classes are blueprints and objects are copies built from them. In JavaScript, objects link to a prototype object and look things up on it when they don't have them. Methods are shared, not copied, and ES6 classes are syntax on top of this.

**How does prototypal inheritance work in JavaScript?**

- Before: Every object has an internal link to another object, its prototype. When you access a property, JavaScript checks the object itself first, then its prototype, then that prototype's prototype, until it finds the property or reaches null. This is why every array can call map: map lives on Array.prototype, not on each array, and all arrays delegate to it.
- After: Every object has a link to another object, its prototype. When you access a property, JavaScript checks the object, then its prototype, then that one's prototype, until it finds it or reaches null. That's why every array can call map: it lives on Array.prototype.

**What is the prototype chain?**

- Before: The prototype chain is the series of links from an object to its prototype, that prototype's prototype, and so on. For an array, it goes from the array to Array.prototype to Object.prototype, whose prototype is null, the end of the chain. Property lookups walk up this chain, much like variable lookups walk up the scope chain.
- After: The prototype chain is the series of links from an object to its prototype, then that prototype's prototype, and so on. For an array it goes array, then Array.prototype, then Object.prototype, then null. Property lookups walk up this chain.

**What's the difference between prototype and __proto__?**

- Before: prototype is a property of constructor functions and classes: it's the object that instances created with new will use as their prototype. __proto__ is an accessor on every object that points to that object's actual prototype. So for const arr = [], arr.__proto__ === Array.prototype. __proto__ is considered legacy; use Object.getPrototypeOf and Object.setPrototypeOf instead.
- After: prototype is a property on constructor functions and classes: it's the object that instances created with new will use as their prototype. __proto__ is on every object and points to its actual prototype. So [].__proto__ === Array.prototype. __proto__ is legacy; use Object.getPrototypeOf.

**What is an own property, and how do you check for one?**

- Before: An own property is defined directly on an object rather than inherited through its prototype. Object.hasOwn(obj, 'key'), or the older obj.hasOwnProperty('key'), returns true only for own properties, while the in operator also returns true for inherited ones. Object.keys and Object.entries only list own enumerable properties.
- After: An own property is defined directly on an object, not inherited through its prototype. Object.hasOwn(obj, 'key') returns true only for own properties, while the in operator also returns true for inherited ones.

**What are the ways to create objects that share a prototype?**

- Before: There are three. Constructor functions called with new, with methods added to the constructor's prototype property. ES6 classes, which do the same thing with cleaner syntax and are the modern standard. And Object.create(proto), which creates an object with the given prototype directly, without any constructor.
- After: There are three. Constructor functions called with new, with methods on the prototype. ES6 classes, which do the same with cleaner syntax and are the modern standard. And Object.create(proto), which makes an object with a given prototype directly.

**What is a constructor function?**

- Before: A constructor function is a regular function called with the new keyword to create objects. By convention its name starts with a capital letter, like function Person(name) { this.name = name; }. Inside it, this refers to the new object being created, and shared methods go on Person.prototype. Arrow functions can't be constructors, because they have no own this and no prototype property.
- After: A constructor function is a regular function called with new to create objects. By convention its name is capitalized, like function Person(name) { this.name = name; }. Inside it, this is the new object, and shared methods go on Person.prototype.

**What happens when you call a function with new?**

- Before: Four steps. A new empty object is created. Its prototype is set to the constructor's prototype property. The constructor runs with this pointing to the new object. Then the new object is returned automatically, unless the constructor explicitly returns a different object.
- After: Four steps. A new empty object is created. Its prototype is set to the constructor's prototype property. The constructor runs with this pointing to the new object. Then the new object is returned automatically.

**Why put methods on the prototype instead of inside the constructor?**

- Before: A method defined inside the constructor, like this.greet = function () {}, creates a new copy of that function for every instance, which wastes memory. A method on the prototype exists once and is shared by every instance through the prototype chain. ES6 classes do this automatically: methods written in the class body go on the prototype.
- After: A method defined inside the constructor, like this.greet = function () {}, creates a new copy of the function for every instance, which wastes memory. A method on the prototype exists once and is shared by all instances. Class methods go on the prototype automatically.

**How does Object.create work, and when would you use it?**

- Before: Object.create(proto) creates a new object whose prototype is proto, without a constructor or new, which gives you direct control over prototype delegation; you then initialize the object yourself, often with an init method. It's also how prototypes are linked for inheritance between constructor functions, and Object.create(null) creates an object with no prototype at all, useful as a clean dictionary.
- After: Object.create(proto) creates a new object whose prototype is proto, without a constructor or new. It gives you direct control over inheritance. Object.create(null) makes an object with no prototype at all, useful as a clean dictionary.

**How do you implement inheritance with constructor functions?**

- Before: In the child constructor, call the parent with the child's this to set up the inherited properties: Parent.call(this, name). Then link the prototypes so the child inherits the parent's methods: Child.prototype = Object.create(Parent.prototype). Finally, set Child.prototype.constructor = Child, because the previous step left it pointing to Parent. Classes with extends and super handle all of this for you.
- After: In the child constructor, call the parent with the child's this: Parent.call(this, name). Then link the prototypes: Child.prototype = Object.create(Parent.prototype). Classes with extends and super do all of this for you.

**Why is extending built-in prototypes like Array.prototype discouraged?**

- Before: Adding methods to a built-in prototype affects every array or object in the program, including code in libraries. If a future version of JavaScript adds a method with the same name but different behavior, your code or a library can break; this has actually forced real JavaScript features to be renamed. Added methods can also show up in for...in loops. Write a standalone utility function instead.
- After: Adding methods to a built-in prototype affects every array or object in the program, including libraries. If JavaScript later adds a method with the same name but different behavior, things can break. Write a standalone utility function instead.

**Why do objects lose their methods when stored as JSON, for example in localStorage?**

- Before: JSON.stringify only keeps own enumerable data properties, so methods and the link to the prototype are lost. When you parse the JSON back, you get plain objects whose prototype is Object.prototype, not instances of your class, so the class methods aren't available. To fix this, recreate the instances after loading, for example by passing the parsed data to the class constructor or a static fromJSON method.
- After: JSON only stores plain data, so methods are lost when you stringify. When you parse it back, you get plain objects, not instances of your class. To fix this, recreate the instances after loading, for example by passing the parsed data to the class constructor.

## Classes & Inheritance (11-classes-inheritance.md)

**What are ES6 classes, and how do they relate to prototypes?**

- Before: Classes are syntax over JavaScript's existing prototype system, not a new inheritance model. A class creates a constructor function, its constructor method becomes that function's body, and the methods written in the class body are added to its prototype. Classes are easier to read and add features like private fields and super, but instances still share methods through the prototype chain.
- After: Classes are cleaner syntax over JavaScript's prototype system, not a new inheritance model. A class creates a constructor function, and the methods in its body go on the prototype. Instances still share methods through the prototype chain.

**How do classes differ from constructor functions?**

- Before: Classes must be called with new; calling one like a regular function throws an error. Class bodies always run in strict mode. Methods are non-enumerable, so they don't appear in for...in loops. Classes also support extends, super, static blocks and private fields. And although classes are hoisted, they're in the temporal dead zone until their declaration, so you can't use one before it's defined.
- After: Classes must be called with new, or they throw an error. They always run in strict mode, and they support extends, super and private fields. They're also not usable before their declaration, unlike function declarations.

**What are getters and setters?**

- Before: Getters and setters are methods that look like properties from the outside. A getter, get fullName() {}, runs when the property is read and is useful for computed values. A setter, set email(value) {}, runs on assignment and is useful for validating or normalizing input. If a setter assigns to a property with its own name, it calls itself forever, so the value is stored under another name, conventionally _email or, better, a private field like #email.
- After: Getters and setters are methods that look like properties. A getter, get fullName() {}, runs when the property is read, useful for computed values. A setter, set email(value) {}, runs on assignment, useful for validating input. Store the real value under another name, like #email, or the setter calls itself forever.

**What is a static method?**

- Before: A static method belongs to the class itself, not to its instances, so you call it on the class: Array.from(), Number.isInteger() or User.fromJSON(data). It's defined with the static keyword. Static methods are used for helpers and factory methods that relate to the class but don't need a particular instance. Inside a static method, this refers to the class.
- After: A static method belongs to the class itself, not its instances, so you call it on the class, like Array.from() or User.fromJSON(data). It's defined with the static keyword and used for helpers and factory methods that don't need a particular instance.

**What are public and private class fields?**

- Before: Fields are properties declared at the top of the class body, like count = 0;, without let, const or var. Public fields are created on each instance, not on the prototype. Private fields start with #, like #balance = 0, and can only be accessed inside the class; referring to one from outside is a syntax error. Methods can be private too, like #validate(), for internal helpers.
- After: Fields are properties declared at the top of a class body, like count = 0;. Public fields are created on each instance. Private fields start with #, like #balance = 0, and can only be used inside the class; using one outside is a syntax error.

**How do you get real privacy in a JavaScript class, and how was it done before private fields?**

- Before: Since ES2022, the # prefix creates truly private fields and methods, enforced by the language. Before that, developers used a leading underscore, like _balance, which was only a convention: the property was still accessible from outside. Real privacy needed closures, keeping data in variables inside the constructor or a module, or a WeakMap keyed by the instance.
- After: Since ES2022, the # prefix creates truly private fields and methods. Before that, developers used a leading underscore like _balance, which was only a convention and still accessible. Real privacy needed closures that kept data in variables inside the constructor.

**How do you override a parent method and still use the parent's version?**

- Before: Define a method with the same name in the child class. That's polymorphism: the child's version is found first on the prototype chain. To extend the parent's behavior rather than replace it completely, call super.methodName() inside it. For example, a Student's introduce method can call super.introduce() and then add a sentence about the student's course.
- After: Define a method with the same name in the child class, and it's found first on the prototype chain. To extend the parent's behavior instead of replacing it, call super.methodName() inside it, then add your own code.

**What does instanceof check?**

- Before: obj instanceof Class returns true if Class.prototype appears anywhere in obj's prototype chain, so a Student instance is an instanceof Student, Person and Object. It can give wrong results across iframes, where each frame has its own copies of built-in constructors, which is why Array.isArray is preferred for checking arrays.
- After: obj instanceof Class returns true if Class.prototype appears anywhere in obj's prototype chain. So a Student instance is an instanceof Student, Person and Object.

**How do you keep this correct when passing a class method as an event handler?**

- Before: Passed as a callback, the method loses its this, and the event system calls it with this set to the DOM element. Fix it by binding it in the constructor, this.handleClick = this.handleClick.bind(this); by passing a bound copy, addEventListener('click', this.handleClick.bind(this)); or by defining it as an arrow function class field, handleClick = () => {}, which always uses the instance.
- After: Passed as an event handler, the method loses its this. Fix it by binding it in the constructor, this.handleClick = this.handleClick.bind(this), or by defining it as an arrow function class field, handleClick = () => {}, which always uses the instance.

**What is method chaining in a class, and how do you enable it?**

- Before: Method chaining calls several methods on the same object in one expression, like account.deposit(100).withdraw(30).deposit(50). To enable it, each method returns this, the instance itself. It's common in builder patterns and libraries like query builders. Methods that need to return a value, like a getter for the balance, end the chain.
- After: Method chaining calls several methods on the same object in one expression, like account.deposit(100).withdraw(30). To enable it, each method returns this. It's common in builder patterns and query builders.

**What is composition, and why is it often preferred over inheritance?**

- Before: Composition builds objects from smaller, independent pieces of behavior instead of inheriting from a parent class. Inheritance creates tight coupling: a change to a parent affects every child, and deep hierarchies get hard to change when real types don't fit neatly into them. With composition, you give each object only the behaviors it needs, like separate canFly and canSwim helpers. React follows the same idea, building UIs from components rather than class hierarchies.
- After: Composition builds objects from smaller, independent pieces of behavior instead of inheriting from a parent class. Inheritance creates tight coupling, and deep hierarchies get hard to change. With composition, each object gets only the behaviors it needs, like separate canFly and canSwim helpers. React works this way.

## The DOM (12-the-dom.md)

**What is the DOM?**

- Before: The Document Object Model is the browser's tree-shaped representation of an HTML document, with a node for every element, piece of text and comment. It's the interface between JavaScript and the page: through the DOM API you can read and change content, structure and styles, and the browser updates what's shown. The DOM is a Web API provided by the browser, not part of the JavaScript language itself, which is why Node.js has no document.
- After: The Document Object Model is the browser's tree-shaped representation of an HTML page, with a node for every element and piece of text. JavaScript uses it to read and change the page. It's provided by the browser, not the JavaScript language, which is why Node.js has no document.

**What types of nodes are in the DOM, and how are they related?**

- Before: The main node types are Document (the root), Element (HTML elements), Text and Comment. They form an inheritance hierarchy: a specific element type like HTMLButtonElement inherits from HTMLElement, then Element, then Node, and Node inherits from EventTarget. That's why every node can use addEventListener, and every element gets methods like querySelector.
- After: The main node types are Document (the root), Element, Text and Comment. They form a hierarchy: a button element inherits from HTMLElement, then Element, then Node. That's why every element gets methods like querySelector and addEventListener.

**What's the difference between querySelector, querySelectorAll and the getElementsBy methods?**

- Before: querySelector returns the first element matching a CSS selector, and querySelectorAll returns all matches as a static NodeList, a snapshot that doesn't change. getElementById returns one element by id, while getElementsByClassName and getElementsByTagName return a live HTMLCollection. querySelector is the most flexible, since it accepts any CSS selector. document.documentElement, document.head and document.body give the html, head and body elements directly.
- After: querySelector returns the first element matching a CSS selector, and querySelectorAll returns all matches. getElementById returns one element by id. querySelector is the most flexible, since it accepts any CSS selector.

**What's the difference between a NodeList and an HTMLCollection?**

- Before: An HTMLCollection, returned by getElementsByClassName and getElementsByTagName, is live: it updates automatically when matching elements are added to or removed from the DOM. The NodeList returned by querySelectorAll is static, a snapshot from when it was called. NodeLists have forEach and HTMLCollections don't. Neither is a real array, so use Array.from or spread to get map, filter and the other array methods.
- After: An HTMLCollection, from getElementsByClassName, is live: it updates automatically when the DOM changes. The NodeList from querySelectorAll is a static snapshot. Neither is a real array, so use Array.from or spread to get map and filter.

**What's the difference between textContent, innerText and innerHTML?**

- Before: textContent gets or sets the plain text of an element and its children, including hidden text, and is the fastest. innerText returns only the visible text, taking CSS into account, which forces a layout calculation. innerHTML gets or sets HTML markup, so tags are parsed into elements. Never put user input into innerHTML, since it can run injected scripts (XSS); use textContent for untrusted text.
- After: textContent gets or sets the plain text of an element. innerText returns only the visible text, taking CSS into account. innerHTML gets or sets HTML markup. Never put user input into innerHTML, since it can run injected scripts (XSS); use textContent instead.

**How do you create elements and add them to the page?**

- Before: Create one with document.createElement('div'), set its content and classes, then insert it. append adds it as the last child and prepend as the first child, while before and after insert it as a sibling, outside the element. An element can only be in one place, so inserting one that's already on the page moves it. To insert a copy, use cloneNode(true), where true also copies its children.
- After: Create one with document.createElement('div'), set its content and classes, then insert it. append adds it as the last child and prepend as the first, while before and after insert it as a sibling. Inserting an element that's already on the page moves it.

**What is insertAdjacentHTML, and what are its positions?**

- Before: el.insertAdjacentHTML(position, html) parses an HTML string and inserts it relative to an element, without replacing existing content the way innerHTML does. The positions are 'beforebegin' (before the element), 'afterbegin' (inside it, before its first child), 'beforeend' (inside it, after its last child) and 'afterend' (after the element). It's a common way to render markup built with template literals, but escape any user data first to avoid XSS.
- After: el.insertAdjacentHTML(position, html) parses an HTML string and inserts it relative to an element, without replacing existing content like innerHTML does. The positions are 'beforebegin', 'afterbegin', 'beforeend' and 'afterend'. Escape any user data first to avoid XSS.

**How do you render a list of items from data into the DOM efficiently?**

- Before: Build all the markup first and insert it once, rather than inserting each item separately, which causes more layout work. One way is to map the data to HTML strings with template literals, join them and insert the result with insertAdjacentHTML. Another is to create elements with createElement, append them to a DocumentFragment and add the fragment in one step. Escape user data, or set it with textContent, to avoid XSS.
- After: Build all the markup first and insert it once, rather than inserting each item separately, which causes more layout work. For example, map the data to HTML strings with template literals, join them and use insertAdjacentHTML. Escape user data to avoid XSS.

**How do you remove an element from the DOM?**

- Before: Call el.remove(); the older way was el.parentElement.removeChild(el). Removing an element also removes its children. Its event listeners are cleaned up once nothing references the element any more, but if your code still holds a reference to it, in a variable or an array, it stays in memory.
- After: Call el.remove(). Removing an element also removes its children. If your code still holds a reference to it in a variable, it stays in memory.

**How do you add, remove and toggle CSS classes?**

- Before: Use classList: add('active'), remove('active'), toggle('active') and contains('active'), which returns a boolean. toggle also takes a second, boolean argument to force the class on or off. Avoid setting className directly, since it replaces every class on the element. Toggling classes and keeping the styles in CSS is usually cleaner than setting inline styles from JavaScript.
- After: Use classList: add('active'), remove('active'), toggle('active') and contains('active'), which returns a boolean. Avoid setting className directly, since it replaces every class on the element. Toggling classes is usually cleaner than setting inline styles from JavaScript.

**How do you read and change an element's styles?**

- Before: el.style.property = 'value' sets an inline style, with camelCase property names like el.style.backgroundColor. But el.style only reads inline styles, not styles from stylesheets. To read the style the browser actually applies, from any source, use getComputedStyle(el).propertyName, which returns strings like '16px'.
- After: el.style.backgroundColor = 'red' sets an inline style, using camelCase names. But el.style only reads inline styles, not those from stylesheets. To read the style the browser actually applies, use getComputedStyle(el).

**What are CSS custom properties, and how do you change them from JavaScript?**

- Before: CSS custom properties, or CSS variables, are values defined once, usually on :root, like --color-primary: #5ec576;, and reused with var(--color-primary). Changing the value in one place updates every use. Unlike Sass variables, they exist at runtime, so JavaScript can change them: document.documentElement.style.setProperty('--color-primary', 'orangered'). This is a common way to implement themes.
- After: CSS custom properties, or CSS variables, are values defined once, usually on :root, like --color-primary: #5ec576;, and reused with var(--color-primary). JavaScript can change them at runtime: document.documentElement.style.setProperty('--color-primary', 'orangered'). It's a common way to implement themes.

**How do you work with attributes?**

- Before: getAttribute('name') reads an attribute, setAttribute('name', 'value') creates or changes one, removeAttribute removes it and hasAttribute checks for it. Standard attributes like id, src or href are also available as properties, but the two can differ: img.src returns the full absolute URL, while getAttribute('src') returns exactly what's written in the HTML, which may be relative.
- After: getAttribute('name') reads an attribute, setAttribute('name', 'value') sets one, removeAttribute removes it and hasAttribute checks for it. Standard attributes like id and src are also available as properties, but img.src returns the full URL while getAttribute('src') returns what's written in the HTML.

**What are data attributes?**

- Before: Data attributes are custom attributes starting with data-, like data-user-id="42", for storing extra information on HTML elements. JavaScript reads them through the dataset object, with the name converted to camelCase: el.dataset.userId. Their values are always strings. They're often used to connect UI elements to data, for example a tab button storing which panel it opens.
- After: Data attributes are custom attributes starting with data-, like data-user-id="42", for storing extra information on HTML elements. JavaScript reads them through dataset, in camelCase: el.dataset.userId. Values are always strings.

**How do you move around the DOM tree from an element?**

- Before: Going down, children gives the child elements, and firstElementChild and lastElementChild the first and last. Going up, parentElement gives the parent, and closest(selector) finds the nearest matching ancestor. Sideways, previousElementSibling and nextElementSibling give the neighbors, and parentElement.children gives all the siblings. The versions without "Element", like childNodes and parentNode, also include text and comment nodes.
- After: Going down, children gives the child elements. Going up, parentElement gives the parent and closest(selector) finds the nearest matching ancestor. Sideways, previousElementSibling and nextElementSibling give the neighbors.

**What does closest do, and why is it useful?**

- Before: el.closest(selector) searches upward, starting with the element itself, and returns the first element that matches the CSS selector, or null if none does. It's essential for event delegation: when a click lands on an icon inside a button, e.target.closest('.btn') finds the button. It's the opposite of querySelector, which searches downward.
- After: el.closest(selector) searches upward, starting with the element itself, and returns the first element that matches the selector, or null. It's essential for event delegation: when a click lands on an icon inside a button, e.target.closest('.btn') finds the button.

**How do you scroll to an element smoothly?**

- Before: el.scrollIntoView({ behavior: 'smooth' }) is the simplest way. For more control, el.getBoundingClientRect() gives the element's position relative to the viewport; add window.scrollY to get its position in the page, then call window.scrollTo({ top, behavior: 'smooth' }). Setting scroll-behavior: smooth on the html element in CSS makes anchor links scroll smoothly without any JavaScript.
- After: el.scrollIntoView({ behavior: 'smooth' }) is the simplest way. Setting scroll-behavior: smooth on the html element in CSS also makes anchor links scroll smoothly without any JavaScript.

**What is application state, and why keep it separate from the DOM?**

- Before: State is all the data an app needs about its current situation: the logged-in user, which tab is open, the items in a cart. Keeping it in JavaScript and rendering the DOM from it gives one source of truth. Reading values back out of the DOM to decide what to do leads to bugs, since the page and the data can get out of sync. This is the core idea behind frameworks like React.
- After: State is all the data an app needs about its current situation, like the logged-in user or the items in a cart. Keep it in JavaScript and render the DOM from it, so there's one source of truth. Reading values back from the DOM leads to bugs. This is the core idea behind React.

**What is localStorage, and what are its limitations?**

- Before: localStorage stores key-value pairs in the browser that persist across reloads and browser restarts, using setItem, getItem and removeItem. It only stores strings, so you save objects with JSON.stringify and read them back with JSON.parse. It's synchronous, so large reads and writes block the main thread; it's limited to about 5MB per origin; and any script on the page can read it, so never store tokens or sensitive data there.
- After: localStorage stores key-value pairs in the browser that persist across reloads, using setItem and getItem. It only stores strings, so use JSON.stringify and JSON.parse for objects. It holds about 5MB, and any script on the page can read it, so never store tokens there.

**What's the difference between localStorage, sessionStorage and cookies?**

- Before: localStorage persists until it's cleared. sessionStorage has the same API but is cleared when the tab closes and isn't shared between tabs. Cookies are small (about 4KB), are sent to the server with every matching request, and can be marked HttpOnly so JavaScript can't read them, which makes them the safer place for session tokens. All three are scoped to the site that created them.
- After: localStorage persists until it's cleared. sessionStorage has the same API but is cleared when the tab closes. Cookies are small, are sent to the server with every request, and can be marked HttpOnly so JavaScript can't read them, which makes them safer for session tokens.

## DOM Events (13-dom-events.md)

**What is an event, and how do you listen for one?**

- Before: An event is a signal that something happened on the page, like a click, a key press, a scroll or a form submit. You listen with el.addEventListener('click', handler), which calls the handler with an event object describing what happened. Unlike the older onclick property, addEventListener lets you attach several handlers to the same event and remove them later with removeEventListener.
- After: An event is a signal that something happened on the page, like a click or a form submit. You listen with el.addEventListener('click', handler), and the handler receives an event object describing what happened. Unlike onclick, you can attach several handlers to the same event.

**How do you remove an event listener, and why does it need the same function?**

- Before: Call el.removeEventListener('click', handler) with the same event type and the same function reference you passed to addEventListener. An inline arrow function can't be removed this way, because writing it again creates a new function, so keep the handler in a variable. Alternatives are the { once: true } option, which removes the listener after it fires once, and an AbortController signal, which removes several listeners at once.
- After: Call el.removeEventListener('click', handler) with the same event type and the same function you passed to addEventListener. An inline arrow function can't be removed this way, because writing it again creates a new function. Keep the handler in a variable.

**What is event propagation?**

- Before: When an event happens on an element, it travels through the DOM in three phases. In the capturing phase, it goes down from the document to the target element. In the target phase, it reaches the element where it happened. In the bubbling phase, it goes back up through every ancestor to the document. Listeners run during bubbling by default, so a click on a button also triggers click listeners on its parents.
- After: When an event happens, it travels through the DOM in three phases: capturing goes down from the document to the target, then the target phase, then bubbling goes back up through every ancestor. Listeners run during bubbling by default, so a click on a button also triggers its parents' click listeners.

**What's the difference between event bubbling and capturing?**

- Before: Capturing runs from the top of the DOM tree down to the target, and bubbling runs from the target back up. Listeners respond during bubbling by default; pass { capture: true } as the third argument to addEventListener to respond during capturing instead. Bubbling is what makes event delegation possible. A few events, like focus and blur, don't bubble.
- After: Capturing runs from the top of the DOM down to the target, and bubbling runs from the target back up. Listeners respond during bubbling by default. Bubbling is what makes event delegation possible.

**What's the difference between e.target and e.currentTarget?**

- Before: e.target is the element where the event originally happened, for example an icon inside the button that was clicked. e.currentTarget is the element whose listener is currently running, the one you called addEventListener on. They're the same when the event happens directly on that element, and differ when it bubbles up from a child. In a regular function handler, this is the same as e.currentTarget.
- After: e.target is the element where the event originally happened, like an icon inside the button. e.currentTarget is the element whose listener is running, the one you called addEventListener on. They differ when the event bubbles up from a child.

**What does stopPropagation do, and when should you use it?**

- Before: e.stopPropagation() stops an event from continuing to bubble up (or capture down), so listeners on ancestor elements don't run. Use it sparingly: it can break other code that relies on bubbling, like event delegation or analytics listening on the document. Checking e.target in the parent's handler is often a better solution.
- After: e.stopPropagation() stops an event from bubbling up, so listeners on ancestors don't run. Use it sparingly, because it can break other code that relies on bubbling, like event delegation. Checking e.target in the parent's handler is often better.

**What does preventDefault do?**

- Before: e.preventDefault() stops the browser's default action for an event, such as a form submitting and reloading the page, a link navigating or a checkbox toggling. It doesn't stop propagation; that's stopPropagation's job. It's standard in submit handlers in single-page apps, where JavaScript handles the submission instead.
- After: e.preventDefault() stops the browser's default action for an event, like a form submitting and reloading the page or a link navigating. It doesn't stop propagation. It's standard in submit handlers where JavaScript handles the submission.

**What is event delegation?**

- Before: Event delegation attaches one listener to a common parent instead of a listener on every child. Because events bubble, a click on any child reaches the parent's listener, and you work out which child was clicked from e.target, usually with e.target.closest('.item'). If closest returns null, the click didn't come from a matching element, so a guard clause returns early.
- After: Event delegation attaches one listener to a common parent instead of one on every child. Because events bubble, a click on any child reaches the parent, and you find which child was clicked with e.target.closest('.item'). If that returns null, return early.

**Why use event delegation?**

- Before: It's more efficient, since one listener replaces possibly hundreds, which uses less memory. More importantly, it handles elements added to the DOM later: they don't exist when you attach the listener, but their events still bubble up to the parent. It's the standard approach for lists, tables and any content rendered dynamically.
- After: It's more efficient, since one listener replaces possibly hundreds. More importantly, it handles elements added to the DOM later, because their events still bubble up to the parent. It's the standard approach for lists and dynamically rendered content.

**How would you build a tabbed component in plain JavaScript?**

- Before: Give each tab a data attribute pointing to its panel, like data-tab="2". Attach one click listener to the tab container (event delegation) and use e.target.closest('.tab') to find the clicked tab, returning early if there isn't one. Then remove the active class from every tab and panel, and add it to the clicked tab and the panel matching its data-tab value. CSS shows only the active panel.
- After: Give each tab a data attribute pointing to its panel, like data-tab="2". Attach one click listener to the tab container and use e.target.closest('.tab') to find the clicked tab. Remove the active class from all tabs and panels, then add it to the clicked tab and its panel. CSS shows only the active panel.

**What are debouncing and throttling?**

- Before: Both limit how often a function runs in response to frequent events. Debouncing waits until the events stop for a set time and then runs once, which suits search-as-you-type, where you only want a request once the user pauses. Throttling runs the function at most once per interval, however many events fire, which suits scroll and resize handlers. Both are usually built with setTimeout and a closure that keeps track of the timer.
- After: Both limit how often a function runs for frequent events. Debouncing waits until the events stop for a set time, then runs once, which suits search-as-you-type. Throttling runs the function at most once per interval, which suits scroll and resize handlers.

**What is the Intersection Observer API?**

- Before: It runs a callback when an element enters or leaves the viewport, or another root element, without listening to scroll events. You create new IntersectionObserver(callback, options) and call observer.observe(el). The options are root (null means the viewport), threshold (how much of the element must be visible to trigger the callback) and rootMargin (which grows or shrinks the root's area, like '-90px').
- After: It runs a callback when an element enters or leaves the viewport, without listening to scroll events. You create new IntersectionObserver(callback, options) and call observer.observe(el). The threshold option sets how much of the element must be visible to trigger it.

**Why use Intersection Observer instead of the scroll event?**

- Before: The scroll event fires many times per second, and running layout calculations like getBoundingClientRect on every event is expensive and can make scrolling janky, especially on mobile. Intersection Observer only calls your code when an element actually crosses the threshold you set, and the browser tracks that efficiently. It's used for sticky navigation, revealing sections on scroll, lazy loading images and infinite scroll.
- After: The scroll event fires many times per second, and doing calculations on each one can make scrolling janky. Intersection Observer only calls your code when an element crosses the threshold you set. It's used for lazy loading images, revealing sections and infinite scroll.

**How do you lazy load images?**

- Before: Natively, add loading="lazy" to the img tag, and the browser waits to load the image until it's near the viewport. For more control, like a blur-up effect, set src to a tiny placeholder and keep the full image URL in data-src. With Intersection Observer, when the image enters the viewport, set its src to dataset.src, remove the blur class once its load event fires, and stop observing it.
- After: The simplest way is to add loading="lazy" to the img tag, so the browser waits to load the image until it's near the viewport. For more control, keep the real URL in data-src and use Intersection Observer to copy it into src when the image enters the viewport.

**How would you build a sticky navigation bar?**

- Before: The simplest way is CSS position: sticky. If you need to add a class once the user scrolls past a section, like the page header, observe that section with Intersection Observer, using a negative rootMargin equal to the nav's height. When the header stops intersecting, add the sticky class, and remove it when it intersects again. This avoids scroll event listeners.
- After: The simplest way is CSS position: sticky. If you need to add a class once the user scrolls past a section, observe that section with Intersection Observer. When it stops intersecting, add the sticky class, and remove it when it intersects again. This avoids scroll listeners.

**What's the difference between DOMContentLoaded and load?**

- Before: DOMContentLoaded fires when the HTML has been fully parsed and the DOM is built, after deferred scripts have run, without waiting for images or iframes. load fires on window when everything, including images and stylesheets, has finished loading. Use DOMContentLoaded to start code that needs the DOM; load is only needed when you depend on images or other resources being loaded, like reading an image's size.
- After: DOMContentLoaded fires when the HTML is parsed and the DOM is built, without waiting for images. load fires when everything, including images and stylesheets, has finished loading. Use DOMContentLoaded to start code that needs the DOM.

**What is the beforeunload event used for?**

- Before: beforeunload fires on window just before the user leaves the page by closing the tab, reloading or navigating away. Calling e.preventDefault() asks the browser to show a generic "Leave site?" confirmation, which is useful for warning about unsaved changes. Browsers don't let you customize the message, and you should only trigger it when there really is unsaved work.
- After: beforeunload fires on window just before the user leaves the page. Calling e.preventDefault() makes the browser show a generic "Leave site?" confirmation, which is useful for warning about unsaved changes. Browsers don't let you customize the message.

**What's the difference between a regular script, async and defer?**

- Before: A regular script in the head stops HTML parsing while it downloads and runs. async downloads the script during parsing but runs it as soon as it arrives, pausing parsing, and async scripts can run in any order. defer downloads during parsing and runs the scripts after the HTML is fully parsed, in the order they appear, before DOMContentLoaded. Use defer for app code and async for independent scripts like analytics. Module scripts are deferred by default.
- After: A regular script stops HTML parsing while it downloads and runs. async downloads during parsing but runs as soon as it arrives, in any order. defer downloads during parsing and runs after the HTML is parsed, in order. Use defer for app code and async for independent scripts like analytics.

## Callbacks, Promises & Fetch (14-callbacks-promises-fetch.md)

**What's the difference between synchronous and asynchronous code?**

- Before: Synchronous code runs line by line, and each line waits for the previous one to finish, so a slow task blocks everything after it. Asynchronous code starts a long-running task, like a network request or a timer, and lets the rest of the code keep running; the result is handled later, when it's ready. JavaScript relies on asynchronous code to stay responsive on its single thread.
- After: Synchronous code runs line by line, and each line waits for the previous one, so a slow task blocks everything after it. Asynchronous code starts a long task, like a network request, and lets the rest keep running; the result is handled later. JavaScript relies on this to stay responsive.

**What is AJAX?**

- Before: AJAX stands for Asynchronous JavaScript and XML. It means requesting data from a server in the background and updating part of the page without a full reload. Despite the name, modern APIs almost always send JSON instead of XML. The original way to make AJAX calls was XMLHttpRequest; today it's the Fetch API or a library like Axios.
- After: AJAX means requesting data from a server in the background and updating part of the page without a full reload. Despite the name, modern APIs usually send JSON, not XML. Today you do it with the Fetch API or a library like Axios.

**What was callback hell, and how was it solved?**

- Before: Callback hell is deeply nested callbacks, where each async step runs inside the previous step's callback, like loading a user, then their posts, then each post's comments. The code drifts to the right, is hard to read and makes error handling repetitive. Promises fixed it by letting you chain steps with then, and async/await made async code read like synchronous code.
- After: Callback hell is deeply nested callbacks, where each async step runs inside the previous one's callback. The code drifts to the right and is hard to read. Promises fixed it by letting you chain steps, and async/await made it read like synchronous code.

**What's the difference between a callback, a promise and async/await?**

- Before: They are three ways to handle the result of async work. A callback is a function you pass in and it's called when the work finishes, usually as (err, data), and nesting them gets messy. A promise is an object for the eventual result, so you chain then and catch and handle errors in one place. async/await is syntax over promises that reads like sequential code and uses try/catch. Today I use async/await by default.
- After: They're three ways to handle the result of async work. A callback is a function called when the work finishes, and nesting them gets messy. A promise is an object for the eventual result that you chain with then and catch. async/await is syntax over promises that reads like normal code. I use async/await by default.

**What is a promise?**

- Before: A promise is an object that represents the eventual result of an asynchronous operation, a placeholder for a value that isn't ready yet. It starts pending and settles once, either fulfilled with a value or rejected with an error, and then never changes. You handle the result with then, catch and finally, or with await. Promises avoid callback hell and give async code one consistent way to handle errors.
- After: A promise is an object that represents the eventual result of an async operation, a placeholder for a value that isn't ready yet. It ends up either fulfilled with a value or rejected with an error. You handle it with then and catch, or with await.

**What are the states of a promise?**

- Before: There are three: pending, the initial state while the operation is in progress; fulfilled, when it completed successfully with a value; and rejected, when it failed with a reason, usually an Error. A promise that's fulfilled or rejected is called settled. Once settled, its state and value can't change.
- After: There are three: pending while the operation is in progress, fulfilled when it succeeded with a value, and rejected when it failed with an error. Once it's fulfilled or rejected, it can't change.

**How do then, catch and finally work?**

- Before: then(onFulfilled) runs when the promise is fulfilled and receives the value. catch(onRejected) runs when it's rejected, or when any earlier step in the chain throws. finally runs either way and receives no value, so it's used for cleanup like hiding a loading spinner. Each of them returns a new promise, which is what makes chaining possible.
- After: then runs when the promise is fulfilled and receives the value. catch runs when it's rejected, or when an earlier step throws. finally runs either way, so it's good for cleanup like hiding a loading spinner. Each returns a new promise, which makes chaining possible.

**How does promise chaining work?**

- Before: Every then returns a new promise. If its callback returns a value, the next then receives that value; if it returns a promise, the chain waits for that promise to settle first. That lets you write sequential async steps without nesting: fetch(url).then(res => res.json()).then(data => ...). A common bug is forgetting to return the promise inside a then, so the chain moves on without waiting. One catch at the end handles errors from any step.
- After: Every then returns a new promise. If its callback returns a value, the next then receives it; if it returns a promise, the chain waits for it. That gives you sequential steps without nesting: fetch(url).then(res => res.json()).then(data => ...). One catch at the end handles errors from any step.

**What happens to a promise rejection that's never caught?**

- Before: It becomes an unhandled promise rejection. The browser logs it as an error in the console, and recent versions of Node.js crash the process by default. Always end a chain with catch or wrap awaits in try/catch, and if you catch an error just to log it, rethrow it when the caller needs to know the operation failed.
- After: It becomes an unhandled promise rejection. The browser logs an error, and recent versions of Node.js crash the process. Always end a chain with catch, or wrap awaits in try/catch.

**What is the Fetch API, and how do you use it?**

- Before: fetch(url, options) makes an HTTP request and returns a promise that resolves to a Response object as soon as the headers arrive. To read the body, you call a method like res.json() or res.text(), which returns another promise. For other methods, pass options: fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }).
- After: fetch(url, options) makes an HTTP request and returns a promise that resolves to a Response. To read the body, call res.json() or res.text(), which return another promise. For a POST, pass options: fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) }).

**Does fetch reject when the server returns a 404 or a 500?**

- Before: No. fetch only rejects on network failures, like being offline or a request the browser blocks. A response with an HTTP error status still counts as a successful response, so you check it yourself: if (!res.ok) throw new Error(`Request failed: ${res.status}`). Throwing inside then rejects the chain, so your catch receives it. Libraries like Axios reject on error statuses automatically.
- After: No. fetch only rejects on network failures, like being offline. A 404 or 500 still counts as a successful response, so you check it yourself: if (!res.ok) throw new Error(`Request failed: ${res.status}`). Throwing inside then sends it to your catch.

**What does res.json() do?**

- Before: It reads the response body to the end and parses it as JSON. It returns a promise because the body may still be arriving after the headers. It rejects if the body isn't valid JSON, for example when a server returns an HTML error page, and a body can only be read once.
- After: It reads the response body and parses it as JSON. It returns a promise because the body may still be arriving. It rejects if the body isn't valid JSON, for example when a server returns an HTML error page.

**How do you create a promise yourself?**

- Before: Use the Promise constructor with an executor function: new Promise((resolve, reject) => { ... }). The executor runs immediately; call resolve(value) when the operation succeeds and reject(error) when it fails. For example, a sleep helper: const wait = ms => new Promise(resolve => setTimeout(resolve, ms)). Promise.resolve(value) and Promise.reject(error) create promises that are already settled.
- After: Use the Promise constructor: new Promise((resolve, reject) => { ... }). Call resolve(value) when the operation succeeds and reject(error) when it fails. For example, a sleep helper: const wait = ms => new Promise(resolve => setTimeout(resolve, ms)).

**What is promisifying?**

- Before: Promisifying converts a callback-based function into one that returns a promise, so it can be used with then or await. You wrap the call in new Promise and call resolve or reject from the original callbacks. For example: const getPosition = () => new Promise((resolve, reject) => navigator.geolocation.getCurrentPosition(resolve, reject)). Node has util.promisify for this.
- After: Promisifying converts a callback-based function into one that returns a promise, so you can use then or await with it. You wrap the call in new Promise and call resolve or reject from the original callback. Node has util.promisify for this.

## async/await & the Event Loop (15-async-await-event-loop.md)

**What do async and await do?**

- Before: An async function always returns a promise: the value it returns fulfills that promise, and an error it throws rejects it. Inside it, await pauses the function until a promise settles, then gives you the fulfilled value or throws the rejection reason. Only the async function pauses, not the whole program, so other code keeps running. It's syntax over promises that makes async code read like synchronous code.
- After: An async function always returns a promise. Inside it, await pauses that function until a promise settles, then gives you the value or throws the error. Only the async function pauses, not the whole program. It makes async code read like synchronous code.

**How do you handle errors with async/await?**

- Before: Wrap the awaited calls in try/catch: a rejected promise makes await throw, so the catch block receives the error, and finally works for cleanup. Remember that the async function itself returns a promise, so if you catch an error only to log it, rethrow it so callers know the operation failed. Without try/catch, the returned promise rejects and the caller has to handle it.
- After: Wrap the awaited calls in try/catch: a rejected promise makes await throw, so the catch block gets the error, and finally handles cleanup. If you catch an error only to log it, rethrow it so callers know the operation failed.

**How do you get the result of an async function from code that isn't async?**

- Before: An async function returns a promise, not the value, so const data = getData() gives you a pending promise. Outside an async function, use then and catch: getData().then(data => ...).catch(err => ...). Alternatively, use an async IIFE, (async () => { const data = await getData(); })(), or top-level await in an ES module.
- After: An async function returns a promise, so const data = getData() gives you a pending promise. Outside an async function, use then and catch: getData().then(data => ...). Or use top-level await in an ES module.

**What's wrong with awaiting several independent requests one after another?**

- Before: Each await waits for the previous request to finish, so three independent requests that each take a second take three seconds in total. Start them all at once and await them together with Promise.all([getA(), getB(), getC()]), which takes about as long as the slowest one. Only await sequentially when a request depends on the result of the one before it.
- After: Each await waits for the previous one, so three independent one-second requests take three seconds. Start them together with Promise.all([getA(), getB(), getC()], which takes about as long as the slowest. Only await in sequence when one request depends on the previous result.

**How do you run async operations one at a time in a loop?**

- Before: Use await inside a for...of loop: for (const id of ids) { await save(id); }, so each iteration waits for the previous one. Don't use forEach for this: it doesn't wait for async callbacks, so they all start at once and the code after forEach runs before they finish. If the operations are independent, run them in parallel with Promise.all(ids.map(save)) instead.
- After: Use await inside a for...of loop: for (const id of ids) { await save(id); }, so each iteration waits for the previous one. Don't use forEach for this, because it doesn't wait for async callbacks. For independent operations, use Promise.all(ids.map(save)).

**What does Promise.all do?**

- Before: Promise.all takes an array of promises and returns a promise that fulfills with an array of their results, in the same order as the input, once all of them have fulfilled. It rejects as soon as any one of them rejects, with that error. The other operations keep running, but their results are discarded. Use it when you need every result to continue.
- After: Promise.all takes an array of promises and returns a promise that fulfills with an array of their results, in the same order, once all have fulfilled. It rejects as soon as any one rejects. Use it when you need every result to continue.

**What's the difference between Promise.all, allSettled, race and any?**

- Before: all fulfills when every promise fulfills and rejects on the first rejection. allSettled waits for every promise to settle and gives an array of { status, value } or { status, reason } objects, never rejecting. race settles as soon as the first promise settles, whether it's fulfilled or rejected. any fulfills with the first promise to fulfill, ignoring rejections, and only rejects, with an AggregateError, if all of them reject.
- After: all fulfills when every promise fulfills and rejects on the first failure. allSettled waits for all of them and reports each success or failure, never rejecting. race settles as soon as the first promise settles. any fulfills with the first success and ignores failures.

**When would you use Promise.allSettled instead of Promise.all?**

- Before: When the operations are independent and you want every result even if some fail. For example, loading several dashboard widgets: one failed request shouldn't stop the others from showing. allSettled gives you the outcome of each one, so you can show the successes and display an error for each failure.
- After: When the operations are independent and you want every result even if some fail. For example, loading several dashboard widgets: one failed request shouldn't stop the others from showing. allSettled tells you the outcome of each one.

**When would you use Promise.race?**

- Before: The classic use is a timeout: race the real request against a promise that rejects after a few seconds, so if the request is too slow, the timeout wins and you treat it as an error. The losing request isn't cancelled, though; its result is just ignored. To actually cancel a fetch, pass it an AbortController signal, or use AbortSignal.timeout(ms) directly.
- After: The classic use is a timeout: race the real request against a promise that rejects after a few seconds, so if the request is too slow, the timeout wins. The losing request isn't cancelled, though. To actually cancel a fetch, use an AbortController.

**What is JavaScript's concurrency model?**

- Before: JavaScript runs code on a single thread with one call stack and handles concurrency with an event loop. Long-running work like timers, network requests and waiting for events is handed to the runtime's APIs, which do it in the background. When an operation finishes, its callback goes into a queue, and the event loop moves queued callbacks onto the call stack whenever it's empty, so nothing blocks while waiting.
- After: JavaScript has a single thread and one call stack, and handles concurrency with the event loop. Slow work like timers and network requests is handed off to the browser. When it finishes, its callback waits in a queue, and the event loop runs it once the call stack is empty.

**What is the event loop?**

- Before: The event loop decides what runs next. Whenever the call stack is empty, it first runs every callback in the microtask queue, such as promise callbacks, until that queue is empty. Then it takes the next task from the task queue, such as a timer or event callback, and runs it, and the cycle repeats. In the browser, it may also render the page between tasks.
- After: The event loop decides what runs next. When the call stack is empty, it first runs all the promise callbacks (the microtask queue), then takes the next task, like a timer or event callback, and the cycle repeats.

**What's the difference between the task queue and the microtask queue?**

- Before: The task queue, also called the callback or macrotask queue, holds callbacks from timers, DOM events and I/O. The microtask queue holds promise callbacks (then, catch, finally and the code after an await), queueMicrotask callbacks and MutationObserver callbacks. Microtasks have priority: whenever the call stack empties, the whole microtask queue runs before the next task. So a resolved promise's callback always runs before a setTimeout(fn, 0) callback.
- After: The task queue holds callbacks from timers and DOM events. The microtask queue holds promise callbacks, including the code after an await. Microtasks have priority: the whole microtask queue runs before the next task, so a promise callback always runs before a setTimeout(fn, 0) callback.

**What does setTimeout(fn, 0) do, and why isn't it immediate?**

- Before: It schedules fn as a task to run as soon as possible, but only after the current synchronous code finishes and every pending microtask has run, so the code after it always runs first. The delay is also a minimum, not a guarantee: if the call stack is busy with a long task, the callback waits. It's sometimes used to defer work until after the current code and a browser render.
- After: It schedules fn to run after the current synchronous code finishes and after any pending promise callbacks, so the code after it always runs first. The delay is a minimum, not a guarantee: if the call stack is busy, the callback waits.

**Why do long-running synchronous tasks freeze the page, and how do you avoid that?**

- Before: The browser renders and handles input on the same main thread that runs JavaScript. While a long loop or heavy calculation runs, the event loop can't render or respond to clicks, so the page freezes. Microtasks can do the same if they keep queuing more microtasks, since the whole queue runs before rendering. Move heavy work to a Web Worker, which runs on a separate thread, or split it into smaller chunks scheduled with setTimeout.
- After: The browser renders the page and handles clicks on the same thread that runs JavaScript. While a long loop or heavy calculation runs, nothing else can happen, so the page freezes. Move heavy work to a Web Worker, or split it into smaller chunks.

**What is a stack trace?**

- Before: A stack trace is the list of function calls that were on the call stack when an error was thrown, from the most recent back to the first, with file names and line numbers. It shows the path the code took to the error: the top line is where it was thrown, and the lines below show what called it. You can read it from error.stack or in the console.
- After: A stack trace is the list of function calls on the call stack when an error was thrown, with file names and line numbers. The top line is where the error happened, and the lines below show what called it. You can read it from error.stack or in the console.

**What are try, catch and finally for?**

- Before: try/catch lets you run code that might throw and handle the error instead of crashing the program. If anything in the try block throws, execution jumps to catch, which receives the error. finally runs afterward whether or not an error happened, even after a return, so it's good for cleanup like hiding a spinner. try/catch only catches errors thrown synchronously, or rejected promises that you await inside the try.
- After: try/catch lets you run code that might throw and handle the error instead of crashing. If anything in try throws, execution jumps to catch, which receives the error. finally runs afterward either way, so it's good for cleanup like hiding a spinner.

**How do you throw and handle custom errors?**

- Before: throw new Error('message') stops the current function and passes the error up the call stack until a try/catch handles it; inside an async function or a then callback, it becomes a rejection. You can create custom error types by extending Error, like class NotFoundError extends Error, and check them with instanceof to handle different failures differently. Throw Error objects rather than strings, so you keep the stack trace.
- After: throw new Error('message') stops the function and passes the error up the call stack until a try/catch handles it. You can make custom types by extending Error, like class NotFoundError extends Error, and check them with instanceof. Throw Error objects, not strings, so you keep the stack trace.

## Modules, npm & Build Tools (16-modules-npm-build-tools.md)

**What is a module, and why split code into modules?**

- Before: A module is a reusable piece of code in its own file, with its own scope, that exports what other code can use and imports what it needs; the modules it imports are its dependencies. Modules let you build an app from small, focused pieces that can be developed and tested separately, hide implementation details behind a public API, avoid clashes between global variables and reuse code across projects.
- After: A module is a reusable piece of code in its own file, with its own scope. It exports what others can use and imports what it needs. Modules keep code organized, hide details behind a public API and avoid clashes between global variables.

**What are ES modules, and how do they differ from regular scripts?**

- Before: ES modules are JavaScript's built-in module system, using import and export. Unlike regular scripts, their top-level variables are scoped to the module instead of becoming globals, they always run in strict mode, top-level this is undefined, and their imports are loaded before the code runs. In the browser, you load one with a script tag with type="module", which is deferred by default.
- After: ES modules are JavaScript's built-in module system, using import and export. Unlike regular scripts, their top-level variables stay inside the module instead of becoming globals, and they run in strict mode. In the browser you load one with <script type="module">.

**What's the difference between named and default exports?**

- Before: A module can have many named exports, like export function add() {}, which you import by their exact names in curly braces: import { add } from './math.js'. It can have one default export, export default function () {}, which you import under any name: import calc from './math.js'. Many teams prefer named exports, because names stay consistent across files and editors can auto-import them.
- After: A module can have many named exports, imported by exact name in curly braces: import { add } from './math.js'. It can have one default export, imported under any name: import calc from './math.js'. Many teams prefer named exports because names stay consistent across files.

**How do you rename imports, or import everything from a module?**

- Before: Use as to rename: import { totalPrice as price } from './cart.js' avoids naming clashes. import * as Cart from './cart.js' imports every named export into a single namespace object, used like Cart.addToCart(). Renaming also works on the export side: export { total as cartTotal }.
- After: Use as to rename: import { totalPrice as price } from './cart.js' avoids naming clashes. import * as Cart from './cart.js' imports everything into one namespace object, used like Cart.addToCart().

**Are imports copies of the exported values?**

- Before: No. ES module imports are live bindings: they point to the exported variable itself, not to a copy. If the exporting module changes the value of an exported let, every importer sees the new value. Importers can't reassign an imported binding, though they can change the contents of an imported object or array.
- After: No. ES module imports are live bindings: they point to the exported variable itself, not a copy. If the exporting module changes an exported let, importers see the new value. Importers can't reassign it.

**How are ES modules loaded?**

- Before: Imports are static, so they're found while the main module is parsed, before any of its code runs, which is why they must be at the top level. The modules are downloaded asynchronously, then each import is linked to its export, then each module's code runs once, dependencies first and the main module last. Because the structure is known before running, bundlers can remove unused code. For loading on demand, use dynamic import(), which returns a promise.
- After: Imports are static, so they're found when the main module is parsed, before any code runs. The modules are downloaded, then each module's code runs once, dependencies first. For loading on demand, use dynamic import(), which returns a promise.

**What is top-level await?**

- Before: Top-level await lets you use await at the top level of an ES module, outside any async function. It pauses that module until the promise settles, and any module that imports it waits too before running. That's useful for loading config or data a module needs before it's used, but because it blocks every importer, use it carefully.
- After: Top-level await lets you use await at the top level of an ES module, outside an async function. It pauses that module until the promise settles, and modules that import it wait too, so use it carefully.

**What's the difference between ES modules and CommonJS?**

- Before: CommonJS is Node.js's original module system, using require() and module.exports. It loads modules synchronously at runtime, and require can be called anywhere, even conditionally. ES modules use import and export, can be analyzed statically and load asynchronously, which enables tree shaking and top-level await. Node supports both; ES modules are the standard for new code, enabled with "type": "module" in package.json or the .mjs extension.
- After: CommonJS is Node.js's original module system, using require() and module.exports, and it loads modules synchronously. ES modules use import and export and load asynchronously, which enables tree shaking. ES modules are the standard for new code.

**What was the module pattern?**

- Before: Before ES modules, developers used an IIFE that kept private variables inside the function and returned an object containing only the public functions, assigned to a global variable. The returned functions kept access to the private variables through closures. It gave encapsulation and avoided polluting the global scope, but dependencies had to be loaded manually, in the right order, with script tags.
- After: Before ES modules, developers used an IIFE that kept private variables inside and returned an object with only the public functions. The returned functions kept access to the private variables through closures. It gave privacy without polluting the global scope.

**What is npm?**

- Before: npm (Node Package Manager) is both a command-line tool and an online registry of open-source packages. It installs packages into node_modules, records them in package.json and locks exact versions in package-lock.json, so every install gets the same versions. It also runs the project scripts defined in package.json, like npm run build, and npx runs a package's command without installing it globally.
- After: npm (Node Package Manager) is a command-line tool and an online registry of open-source packages. It installs packages into node_modules, records them in package.json, and locks exact versions in package-lock.json. It also runs scripts like npm run build.

**What is package.json?**

- Before: package.json is a project's manifest. It lists the project's name and version, its dependencies and devDependencies with allowed version ranges, scripts you run with npm run, and settings like "type": "module" or browserslist. npm init creates it, and npm install installs everything it lists, which is why node_modules doesn't need to be committed.
- After: package.json is a project's manifest. It lists the project's name, its dependencies and devDependencies, and scripts you run with npm run. npm install installs everything it lists, which is why node_modules doesn't need to be committed.

**What is semantic versioning, and what do ^ and ~ mean in package.json?**

- Before: Semantic versioning is MAJOR.MINOR.PATCH: a major version can include breaking changes, a minor version adds backward-compatible features and a patch fixes bugs. In package.json, ^1.2.3 allows any 1.x.x version from 1.2.3 up, and ~1.2.3 only allows patch updates within 1.2.x. package-lock.json then records the exact version that was installed.
- After: Semantic versioning is MAJOR.MINOR.PATCH: a major version can break things, a minor adds backward-compatible features and a patch fixes bugs. In package.json, ^1.2.3 allows updates up to the next major version, and ~1.2.3 only allows patch updates.

**What does a build process do for a JavaScript app?**

- Before: It turns development code into optimized files for production. Bundling combines modules into a few files and removes unused code. Transpiling converts modern syntax, TypeScript and JSX into JavaScript the target browsers understand. Minification strips whitespace and shortens names to shrink files, and polyfills are added for missing features. Tools like Vite, webpack and Parcel run these steps, usually through npm run build.
- After: It turns development code into optimized files for production. Bundling combines modules into a few files. Transpiling converts modern syntax, TypeScript and JSX into code browsers understand. Minification shrinks the files. Tools like Vite and webpack run these steps.

**What does a bundler do, and why do we still use one?**

- Before: A bundler starts from an entry file, follows every import and combines the modules into a small number of optimized files. Along the way it removes unused exports, minifies the code, splits it into chunks that load on demand and handles imports of CSS and images. Browsers support ES modules natively, but loading hundreds of small files is slow, so bundling still improves performance. In development, tools like Vite also provide a fast dev server with hot module replacement.
- After: A bundler starts from an entry file, follows every import and combines the modules into a few optimized files. It also removes unused code and minifies. Browsers support modules natively, but loading hundreds of small files is slow, so bundling still helps performance.

**What is tree shaking?**

- Before: Tree shaking is removing code that's never used from the final bundle. Because ES module imports and exports are static, a bundler can see exactly which exports each file uses and drop the rest. It works best with named exports and libraries without side effects; CommonJS modules are harder to tree-shake because require is dynamic.
- After: Tree shaking is removing code that's never used from the final bundle. Because ES module imports and exports are static, a bundler can see which exports are actually used and drop the rest.

**What is hot module replacement?**

- Before: Hot module replacement (HMR) swaps a changed module into the running app during development without a full page reload. That keeps the app's current state, like form inputs or React component state, so you see changes instantly. Dev servers like Vite, webpack and Parcel provide it.
- After: Hot module replacement (HMR) swaps a changed module into the running app during development without a full page reload. That keeps the app's current state, like form inputs, so you see changes instantly. Vite provides it.

**What's the difference between transpiling and polyfilling?**

- Before: Transpiling converts new syntax into older syntax that does the same thing, like arrow functions into regular functions or classes into constructor functions; Babel is the classic tool. But some features are new APIs, not syntax, like Promise, Array.prototype.at or Object.groupBy, and transpiling can't create them. Polyfilling adds code that implements those missing features in older browsers, usually from core-js.
- After: Transpiling converts new syntax into older syntax that does the same thing, like arrow functions into regular functions; Babel is the classic tool. Polyfilling adds code that implements missing features, like Promise, in older browsers. Transpiling can't create new APIs.

**How do you control which browsers your build supports?**

- Before: With a browserslist configuration, in package.json or a .browserslistrc file, using queries like "> 0.5%, last 2 versions, not dead". Tools such as @babel/preset-env, Autoprefixer and Vite read it to decide which syntax to transpile, which polyfills to include and which CSS prefixes to add. Targeting only modern browsers produces smaller, faster bundles.
- After: With a browserslist configuration, in package.json or a .browserslistrc file, using queries like "> 0.5%, last 2 versions". Tools like Babel and Autoprefixer read it to decide what to transpile. Targeting only modern browsers gives smaller bundles.

**What are environment variables in a frontend project, and what's the catch?**

- Before: They hold configuration that differs per environment, such as the API base URL. In Vite, only variables that start with VITE_ are exposed to client code, and you read them with import.meta.env.VITE_API_URL. They're inlined into the bundle at build time, so changing one means rebuilding, and anyone can read them in the browser. Never put secrets in them. Create React App used REACT_APP_ and is deprecated.
- After: They hold configuration that differs per environment, like the API URL. In Vite, only variables starting with VITE_ reach client code, read with import.meta.env.VITE_API_URL. They're baked into the bundle, so anyone can read them in the browser. Never put secrets in them.

## Common Interview Coding Patterns (17-common-interview-coding-patterns.md)

**How would you implement debounce?**

- Before: Debounce returns a wrapper that restarts a timer on every call and only runs the real function once calls stop for the delay. function debounce(fn, delay) { let timer; return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), delay); }; }. The timer variable lives in a closure. Use it for search-as-you-type: const onInput = debounce(search, 300).
- After: Debounce returns a wrapper that restarts a timer on every call, so the real function only runs once calls stop for the delay. function debounce(fn, delay) { let timer; return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), delay); }; }. Use it for search-as-you-type.

**How would you implement throttle?**

- Before: Throttle lets a function run at most once per interval and ignores calls in between. function throttle(fn, limit) { let last = 0; return (...args) => { const now = Date.now(); if (now - last >= limit) { last = now; fn(...args); } }; }. The last variable is kept in a closure. Use it for scroll and resize handlers. Debounce waits until activity stops; throttle runs at a steady pace during activity.
- After: Throttle lets a function run at most once per interval and ignores calls in between. function throttle(fn, limit) { let last = 0; return (...args) => { const now = Date.now(); if (now - last >= limit) { last = now; fn(...args); } }; }. Use it for scroll handlers. Debounce waits until activity stops; throttle runs at a steady pace.

**How would you implement memoize?**

- Before: Memoize wraps a function and caches results by argument, so repeat calls skip the work. function memoize(fn) { const cache = new Map(); return (arg) => { if (!cache.has(arg)) cache.set(arg, fn(arg)); return cache.get(arg); }; }. The cache lives in a closure. It only works safely for pure functions with simple arguments. For several arguments you need a key, such as JSON.stringify(args). The cache grows forever unless you limit it.
- After: Memoize wraps a function and caches results by argument, so repeat calls skip the work. function memoize(fn) { const cache = new Map(); return (arg) => { if (!cache.has(arg)) cache.set(arg, fn(arg)); return cache.get(arg); }; }. The cache lives in a closure. It's only safe for pure functions.

**How would you implement currying?**

- Before: A generic curry collects arguments until it has as many as the original function expects, then calls it. function curry(fn) { return function curried(...args) { return args.length >= fn.length ? fn(...args) : (...more) => curried(...args, ...more); }; }. Then curry((a, b, c) => a + b + c) works as f(1)(2)(3) or f(1, 2)(3). It relies on closures to remember earlier arguments, and fn.length doesn't count default or rest parameters.
- After: A curry function collects arguments until it has as many as the original needs, then calls it. function curry(fn) { return function curried(...args) { return args.length >= fn.length ? fn(...args) : (...more) => curried(...args, ...more); }; }. Then f(1)(2)(3) and f(1, 2)(3) both work. It relies on closures.

**How would you implement your own bind?**

- Before: bind returns a new function that calls the original with a fixed this and any preset arguments. Function.prototype.myBind = function (ctx, ...preset) { const fn = this; return function (...args) { return fn.apply(ctx, [...preset, ...args]); }; }. The returned function closes over fn, ctx and preset. This version skips the case where the bound function is called with new, which the real bind handles. Usage: const hi = person.greet.myBind(person).
- After: bind returns a new function that calls the original with a fixed this and any preset arguments. Function.prototype.myBind = function (ctx, ...preset) { const fn = this; return function (...args) { return fn.apply(ctx, [...preset, ...args]); }; }. The returned function closes over fn, ctx and preset.

**How would you flatten a nested array?**

- Before: The built-in way is arr.flat(Infinity), which flattens any depth. By hand, use recursion: const flatten = (arr) => arr.reduce((acc, x) => Array.isArray(x) ? acc.concat(flatten(x)) : acc.concat(x), []). If x is an array, flatten it first, otherwise add it. flatten([1, [2, [3]]]) gives [1, 2, 3]. Mention flat first, then show you can write the recursive version.
- After: The built-in way is arr.flat(Infinity). By hand, use recursion: const flatten = (arr) => arr.reduce((acc, x) => Array.isArray(x) ? acc.concat(flatten(x)) : acc.concat(x), []). flatten([1, [2, [3]]]) gives [1, 2, 3]. Mention flat first, then show the recursive version.

**How would you make a deep clone of an object?**

- Before: Use structuredClone(obj). It deep copies nested objects, arrays, Dates, Maps and Sets, and handles circular references, but it throws on functions. JSON.parse(JSON.stringify(obj)) works for plain data but drops functions and undefined and turns Dates into strings. A hand-written version recurses: function clone(v) { if (v === null || typeof v !== 'object') return v; const out = Array.isArray(v) ? [] : {}; for (const k in v) out[k] = clone(v[k]); return out; }. It breaks on circular references and special types like Date.
- After: Use structuredClone(obj). It deep copies nested objects, arrays, Dates, Maps and Sets. JSON.parse(JSON.stringify(obj)) works for plain data but drops functions and turns Dates into strings. By hand you recurse over the keys, but that breaks on circular references.

