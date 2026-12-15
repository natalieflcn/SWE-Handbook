# Set: any, unknown, never and void
Description: The special types: why any is dangerous and how it spreads, unknown as the safe alternative, never and void, ts-expect-error, and the object, {} and Object types.

Q: What is the any type, and why should you avoid it?
A: any switches off type checking for a value. You can call any method on it or read any property, and TypeScript won't complain, so mistakes like user.nmae only show up at runtime, and you lose autocomplete. It's like writing plain JavaScript in that spot, but with a type that looks safe to anyone reading it.

Q: How does any spread through a codebase?
A: Anything you get from an any is also any. If const data: any = await res.json(), then data.user.name and anything computed from it are also any, so checking is quietly off along a whole chain of code. That's why you stop it at the source: type the result as unknown, or validate it, as soon as it enters your code.

Q: What is unknown, and how is it different from any?
A: Both can hold any value, but unknown is the safe version. With any you can do anything unchecked. With unknown you can do nothing until you narrow it with typeof, instanceof or a validation library. Use it for parsed JSON, API responses and caught errors.

Q: When is using any acceptable?
A: In a few deliberate cases: while migrating a JavaScript codebase, to get it compiling before you type it properly; in quick prototypes and test mocks; or for a gap in a third-party library's types that's hard to model. Even then, prefer unknown when you can, keep any as local as possible, and leave a comment explaining why.

Q: What does noImplicitAny do?
A: When TypeScript can't work out a type, like an unannotated function parameter, it falls back to any. noImplicitAny turns that silent fallback into an error, so you have to write the type. It's part of strict.

Q: What is the never type?
A: never is the type with no values: something that can't happen. A function that always throws returns never. It's also what's left when narrowing removes every possibility, which is how exhaustiveness checks work. If you see never in an error like "not assignable to parameter of type 'never'", it usually means an empty array was inferred as never[].

Q: What's the difference between void and undefined?
A: void is used as a return type to mean callers shouldn't use the result: function logIt(msg: string): void. undefined is the type of an actual value. A callback typed to return void can be given a function that returns something, which is why nums.forEach(n => results.push(n)) is fine: the returned value is simply ignored.

Q: What's the difference between @ts-ignore and @ts-expect-error?
A: Both comments silence the type error on the next line. @ts-ignore stays silent forever, even after the problem is fixed. @ts-expect-error becomes an error itself if the next line has no type error, so TypeScript tells you to remove it once the problem is fixed. Prefer @ts-expect-error with a short reason, and treat both as a last resort.

Q: What's the difference between object, {} and Object as types?
A: object means any non-primitive value: objects, arrays and functions. {} means anything that isn't null or undefined, so even strings fit, which surprises people. Avoid both: use Record<string, unknown> for an object with unknown keys, or unknown for truly anything.
