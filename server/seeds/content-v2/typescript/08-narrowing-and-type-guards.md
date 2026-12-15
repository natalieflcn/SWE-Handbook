# Set: Narrowing and Type Guards
Description: How TypeScript narrows unions with control flow, the checks it understands, truthiness pitfalls, type predicates, assertion functions, the non-null assertion, and typing caught errors.

Q: What is narrowing in TypeScript?
A: Narrowing is TypeScript following your checks to work out a more specific type inside a branch. Given id: string | number, inside if (typeof id === "string") it knows id is a string, and in the else branch a number. You just write ordinary JavaScript checks.

Q: Which checks does TypeScript understand for narrowing?
A: typeof for primitives, truthiness, === against null or undefined, the in operator, instanceof for classes, Array.isArray, and checking a discriminant property like result.status === "success". For anything else, you can write your own type predicate.

Q: What are the pitfalls of narrowing with truthiness checks?
A: if (value) removes null and undefined, but it also skips 0, "" and false, which are often valid values. if (count) treats a count of 0 as missing. When zero or empty is real, check explicitly: if (count !== undefined).

Q: How does the in operator narrow a type?
A: "email" in contact checks at runtime whether the object has that property, and TypeScript narrows a union to the members that have it. It's useful for unions without a shared discriminant. If you control the types, a discriminant like kind is usually clearer.

Q: When do you use instanceof for narrowing, and when doesn't it work?
A: instanceof checks whether an object was made by a class, so if (error instanceof Error) gives you error.message. It works for classes because they exist at runtime. It doesn't work for interfaces or type aliases, which are erased: use a discriminant property or in instead.

Q: What is a type predicate (a user-defined type guard)?
A: A function whose return type is value is User tells TypeScript the argument is a User whenever it returns true: function isUser(value: unknown): value is User {...}. Then if (isUser(data)) narrows data. TypeScript trusts the body, so an incomplete check makes the narrowing wrong.

Q: How do you remove undefined or null values from an array in a type-safe way?
A: In TypeScript 5.5 and later, .filter(n => n !== undefined) on a (string | undefined)[] infers string[]. In older versions, write the predicate yourself: .filter((n): n is string => n !== undefined). filter(Boolean) doesn't narrow the type and also drops 0 and "".

Q: What is an assertion function?
A: An assertion function throws if a condition is false, and is declared so TypeScript narrows after the call: function assertDefined<T>(value: T): asserts value is NonNullable<T>. After assertDefined(user), user is no longer possibly undefined.

Q: What does the non-null assertion operator ! do, and when is it risky?
A: value! tells TypeScript to treat a value as not null or undefined, like document.getElementById("root")!. It adds no runtime check, so if you're wrong you get the crash strictNullChecks was meant to prevent. Prefer a real check or optional chaining.

Q: Why is narrowing sometimes lost inside callbacks?
A: Narrowing applies at a point in the code, but a callback runs later, when the value could have changed, so TypeScript may go back to the wider type. The simple fix is to copy the narrowed value into a const before the callback.

Q: How should you handle the error in a catch block in TypeScript?
A: With strict on, the caught error is typed unknown, because JavaScript lets you throw anything. Narrow it before use: catch (error) { const message = error instanceof Error ? error.message : String(error); }.
