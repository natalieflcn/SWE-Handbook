# Set: Scope, Hoisting & this
Description: How JavaScript decides which variables code can see and when they exist: scope, the scope chain, hoisting, the temporal dead zone, this, and call, apply and bind.

Q: What is scope, and what kinds of scope does JavaScript have?
A: Scope determines where a variable can be accessed. JavaScript has global scope, function scope for variables inside a function, and block scope for let and const inside curly braces. var ignores block scope.

Q: What is lexical scoping?
A: Lexical scoping means a variable's scope is decided by where it's written in the code, not where the function is called. An inner function can use the variables of the functions around it. This is what makes closures possible.

Q: What is the scope chain?
A: When code uses a variable, the engine looks in the current scope, then the parent scope, and so on up to global. That's the scope chain. If it isn't found, you get a ReferenceError. Lookups only go outward, never into a child scope.

Q: What is variable shadowing?
A: Shadowing is when a variable in an inner scope has the same name as one in an outer scope. Inside the inner scope, the inner variable hides the outer one, because the lookup stops at the first match on the scope chain. It's legal, but it can cause confusing bugs, so linters often warn about it.

Q: What is hoisting?
A: Hoisting means declarations are available before the line where they're written. Function declarations can be called early, and var is hoisted as undefined. let and const are hoisted too, but reading them early throws a ReferenceError.

Q: How does hoisting differ for function declarations, var, let, const and function expressions?
A: Function declarations are hoisted with their full definition. var is hoisted as undefined, so reading it early gives undefined. let and const are hoisted but throw a ReferenceError until their line runs. Function expressions follow the rules of the variable holding them.

Q: What is the temporal dead zone?
A: The stretch of a block between its start and a let/const declaration. Reading the variable there throws a ReferenceError instead of returning undefined.

Q: Why should you avoid var?
A: var is function-scoped, so a var in a loop or if block leaks out of it. It can be redeclared without an error, and it's hoisted as undefined, which hides bugs from using a variable too early. let and const fix these.

Q: What is the this keyword?
A: this is a special variable that usually refers to the object a function was called on. For regular functions, its value isn't fixed when the function is written; it's set each time the function is called, depending on how it's called. Arrow functions are the exception: they don't have their own this and use the this of the scope around them.

Q: What is this in different contexts?
A: In a method call, obj.method(), this is obj. In a plain function call, it's undefined in strict mode. In an arrow function, it comes from the surrounding scope. In a class or constructor called with new, it's the new instance.

Q: Why does a method lose its this when you pass it as a callback?
A: this is set by how a function is called, not where it's defined. When you pass obj.method as a callback, it's later called without obj, so this is lost. Fix it with obj.method.bind(obj) or an arrow function, () => obj.method().

Q: Why shouldn't you use an arrow function as an object method?
A: Arrow functions don't have their own this; they take it from the surrounding scope, not from the object. So this.name inside an arrow-function method won't refer to the object. Use regular method syntax for methods.

Q: What's the difference between call, apply and bind?
A: All three set the value of this for a function. call invokes the function immediately with arguments listed one by one: fn.call(obj, a, b). apply is the same but takes an array: fn.apply(obj, [a, b]). bind doesn't invoke it; it returns a new function with this fixed.

Q: When do you use bind in practice?
A: Mostly to keep this correct when passing a method as a callback, like an event handler in a class: button.addEventListener('click', this.handleClick.bind(this)). Arrow functions have replaced many uses of bind.

Q: What is the arguments object?
A: arguments is an array-like object, available inside regular functions, that holds every argument passed to the call, whether or not the function declared parameters for them. It isn't a real array, so it has no map or filter, and arrow functions don't have it. In modern code, rest parameters, function f(...args), replace it with a real array.

Q: What is the global object?
A: The global object holds globally available values: window in browsers, global in Node.js, and globalThis in both. Top-level var and function declarations in a script become properties on it. Avoid adding to it, since globals can clash between scripts.
