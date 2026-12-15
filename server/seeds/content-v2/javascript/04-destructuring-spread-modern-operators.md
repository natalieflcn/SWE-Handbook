# Set: Destructuring, Spread & Modern Operators
Description: ES6+ syntax used in everyday code: destructuring, spread and rest, short-circuiting, nullish coalescing, optional chaining and looping over objects.

Q: What is destructuring?
A: Destructuring unpacks values from arrays, or properties from objects, into separate variables. Arrays work by position, const [first, second] = arr, and objects by name, const { name, age } = user. React uses it everywhere, like const [count, setCount] = useState(0).

Q: How do you skip elements, set defaults and destructure nested arrays?
A: Leave a gap to skip a position: const [first, , third] = arr. Add = for a default, which is used when the value is undefined: const [a = 1, b = 1] = [8] gives a = 8 and b = 1. Nested arrays are destructured with nested brackets: const [x, [y, z]] = [2, [5, 6]].

Q: How do you swap two variables with destructuring?
A: [a, b] = [b, a]. The right side builds a temporary array of the current values, and the left side destructures it back in the opposite order, so you don't need a temporary variable.

Q: How do you rename variables and set defaults when destructuring objects?
A: Use a colon to rename: const { name: userName } = user creates a variable called userName. Use = for a default, applied when the property is undefined: const { menu = [] } = restaurant. They combine: const { menu: items = [] } = restaurant. Defaults are useful when data from an API might be missing a field.

Q: How do you destructure nested objects?
A: Mirror the object's shape: const { fri: { open, close } } = openingHours pulls open and close out of the fri object, and you can rename at the same time, like { fri: { open: o, close: c } }. fri itself isn't created as a variable. If fri is undefined this throws, so a default like { fri: { open } = {} } guards against it.

Q: How do you destructure into variables that already exist?
A: Wrap the whole assignment in parentheses: ({ a, b } = obj);. Without them, JavaScript reads the opening curly brace as the start of a code block, not an object pattern, and throws a syntax error. Array destructuring doesn't need this: [a, b] = arr works as is.

Q: Why destructure an object in a function's parameters?
A: With one options object, like function createUser({ name, role = 'student' }), callers pass arguments by name instead of remembering their order, and defaults live in one place. It's the same pattern React components use for props.

Q: Can a function return multiple values?
A: Not directly, but it can return an array or object that the caller destructures, like const [min, max] = getRange(nums) or const { data, error } = await fetchUser(). Returning an object is safer when there are more than two values, since callers pick values by name rather than position.

Q: What does the spread operator do?
A: Spread, written ..., expands an array, string or other iterable into individual elements, or an object into its properties. Common uses are copying, [...arr] and { ...obj }; merging, [...a, ...b] and { ...defaults, ...options }; and passing array elements as arguments, Math.max(...nums). Copies are shallow.

Q: How do you copy or merge objects with spread, and what's the catch?
A: { ...obj } makes a shallow copy and { ...a, ...b } merges objects, with later properties winning. { ...user, name: 'New' } updates one property without mutating the original, the standard pattern for React state. The catch is that nested objects are still shared.

Q: What's the difference between spread and rest?
A: They use the same ... syntax but do opposite things. Spread expands an array or object into separate values, like in an array literal or function call. Rest collects the remaining values into an array, like in a function's parameter list or on the left of a destructuring.

Q: How does the rest pattern work in destructuring?
A: Rest collects whatever is left into a new array or object. const [first, ...others] = [1, 2, 3] gives first = 1 and others = [2, 3]. const { password, ...safeUser } = user keeps every property except password in safeUser, a common way to strip a field before sending data. The rest element has to come last.

Q: What are rest parameters?
A: A rest parameter, like function sum(...numbers), collects any number of arguments into a real array. It replaces the old arguments object. It must be the last parameter, and you can combine it with regular ones: function log(level, ...messages).

Q: How do && and || work beyond true and false?
A: They accept any type and return one of their operands, not necessarily a boolean, and they short-circuit. || returns the first truthy operand, so name || 'Guest' sets a fallback. && returns the first falsy operand, so user && user.name only reads name when user exists.

Q: How can short-circuiting replace an if statement?
A: isLoggedIn && showDashboard() only calls the function when isLoggedIn is truthy, and value || defaultValue picks a fallback. React uses the same idea: {isLoading && <Spinner />}. It's concise, but for anything with several steps an if statement is clearer. Watch out in JSX: {count && <List />} renders 0 when count is 0.

Q: What's the difference between ?? and ||?
A: ?? returns the right side only when the left is null or undefined. || returns it for any falsy value, including 0, '' and false. So guests ?? 10 keeps a valid 0, while guests || 10 wrongly replaces it with 10.

Q: What do ||=, &&= and ??= do?
A: They're logical assignment operators. a ||= b assigns b only if a is falsy, a ??= b assigns b only if a is null or undefined, and a &&= b assigns b only if a is truthy. For example, options.retries ??= 3 sets a default without overwriting a 0.

Q: What is optional chaining?
A: The ?. operator returns undefined if the value before it is null or undefined, instead of throwing a TypeError. user?.address?.street safely reads a nested property that might not exist. It pairs well with ??, as in user?.name ?? 'Anonymous'.

Q: What's the difference between for...of and for...in?
A: for...of loops over the values of an iterable, like an array, string, Set or Map. for...in loops over an object's property keys as strings, including inherited ones. Avoid for...in on arrays; use for...of for arrays and Object.keys or Object.entries for objects.

Q: How do you get the index while looping with for...of?
A: Loop over arr.entries(), which yields [index, value] pairs, and destructure them: for (const [i, item] of arr.entries()) { ... }. That keeps for...of's support for break, continue and await while giving you the index.

Q: How do you loop over an object's keys, values or entries?
A: Object.keys(obj) returns the keys, Object.values(obj) the values and Object.entries(obj) the [key, value] pairs, all as arrays. Loop over them with for...of: for (const [key, value] of Object.entries(obj)).

Q: What are enhanced object literals?
A: They're ES6 shortcuts for writing object literals. Property shorthand lets you write { name, age } instead of { name: name, age: age }. Method shorthand lets you write greet() {} instead of greet: function () {}. Computed property names let you use an expression as a key, like { [`day-${i}`]: hours }.

Q: What is JSON, and how do you convert between JSON and JavaScript values?
A: JSON is a text format for data, based on JavaScript's object and array syntax, and it's what most web APIs send and receive. JSON.stringify turns a value into a JSON string, and JSON.parse turns it back. JSON only holds plain data, so functions and undefined are dropped and Dates become strings.
