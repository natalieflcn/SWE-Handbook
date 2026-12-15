# Set: Common Interview Coding Patterns
Description: Small functions interviewers ask you to write by hand: debounce, throttle, memoize, curry, bind, flatten and deep clone.

Q: How would you implement debounce?
A: Debounce returns a wrapper that restarts a timer on every call, so the real function only runs once calls stop for the delay. function debounce(fn, delay) { let timer; return (...args) => { clearTimeout(timer); timer = setTimeout(() => fn(...args), delay); }; }. Use it for search-as-you-type.

Q: How would you implement throttle?
A: Throttle lets a function run at most once per interval and ignores calls in between. function throttle(fn, limit) { let last = 0; return (...args) => { const now = Date.now(); if (now - last >= limit) { last = now; fn(...args); } }; }. Use it for scroll handlers. Debounce waits until activity stops; throttle runs at a steady pace.

Q: How would you implement memoize?
A: Memoize wraps a function and caches results by argument, so repeat calls skip the work. function memoize(fn) { const cache = new Map(); return (arg) => { if (!cache.has(arg)) cache.set(arg, fn(arg)); return cache.get(arg); }; }. The cache lives in a closure. It's only safe for pure functions.

Q: How would you implement currying?
A: A curry function collects arguments until it has as many as the original needs, then calls it. function curry(fn) { return function curried(...args) { return args.length >= fn.length ? fn(...args) : (...more) => curried(...args, ...more); }; }. Then f(1)(2)(3) and f(1, 2)(3) both work. It relies on closures.

Q: How would you implement your own bind?
A: bind returns a new function that calls the original with a fixed this and any preset arguments. Function.prototype.myBind = function (ctx, ...preset) { const fn = this; return function (...args) { return fn.apply(ctx, [...preset, ...args]); }; }. The returned function closes over fn, ctx and preset.

Q: How would you flatten a nested array?
A: The built-in way is arr.flat(Infinity). By hand, use recursion: const flatten = (arr) => arr.reduce((acc, x) => Array.isArray(x) ? acc.concat(flatten(x)) : acc.concat(x), []). flatten([1, [2, [3]]]) gives [1, 2, 3]. Mention flat first, then show the recursive version.

Q: How would you make a deep clone of an object?
A: Use structuredClone(obj). It deep copies nested objects, arrays, Dates, Maps and Sets. JSON.parse(JSON.stringify(obj)) works for plain data but drops functions and turns Dates into strings. By hand you recurse over the keys, but that breaks on circular references.
