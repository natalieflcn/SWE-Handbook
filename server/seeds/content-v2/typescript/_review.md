# typescript: before and after

163 answers changed, 2 left as they were (not listed).

## TypeScript Fundamentals and Tooling (01-typescript-fundamentals-and-tooling.md)

**Is TypeScript a different language from JavaScript?**

- Before: It's a superset of JavaScript: it adds type syntax on top, and any JavaScript is valid TypeScript syntax, though the checker may report errors in it. The runtime behavior is JavaScript's. TypeScript doesn't add a new runtime or new built-in methods, and compiling mostly just removes the types. A few older features do generate code, like enums, namespaces and constructor parameter properties, which is one reason many teams avoid them. So knowing JavaScript well, like closures, this and the event loop, still matters as much as knowing the types.
- After: It's a superset of JavaScript: it adds type syntax on top, and any JavaScript is valid TypeScript, though the checker may report errors in it. The runtime is still JavaScript, and compiling mostly just removes the types. So knowing JavaScript well, like closures, this and the event loop, matters as much as knowing the types.

**What happens to your types when TypeScript code runs?**

- Before: Nothing, because they're gone. Types are erased when the code is compiled, so the JavaScript that runs has no interfaces or type annotations and does no type checks. That has real consequences: you can't check if (x instanceof User) when User is an interface, typeof only tells you JavaScript types like "object" or "string", and data from an API, a form or JSON.parse isn't checked against your types at all. TypeScript guarantees your code is consistent with itself, not that the outside world sends what you expect.
- After: Nothing, they're gone. Types are erased when the code is compiled, so the JavaScript that runs has no type checks. That's why data from an API, a form or JSON.parse isn't checked against your types at all.

**What's the difference between type checking and transpiling TypeScript?**

- Before: Type checking finds errors. Transpiling turns .ts files into .js by removing the types. tsc does both. Vite, esbuild, SWC, tsx and Node's built-in support only transpile: they strip types one file at a time without checking them, which is why they're fast. So vite build or a dev server can run code that has type errors. That's why projects also run tsc --noEmit (or tsc -b, as the Vite template's build script does) in the build, in CI and in a pre-commit hook. Your editor shows errors live through the TypeScript language server.
- After: Type checking finds errors. Transpiling turns .ts files into .js by removing the types. tsc does both, but tools like Vite, esbuild and tsx only strip the types without checking them, which is why they're fast. So a dev server can run code that has type errors. That's why projects also run tsc --noEmit in the build and in CI.

**How do you run TypeScript code in Node?**

- Before: There are three common ways. You can compile with tsc to a dist folder and run node dist/index.js, the usual production setup. In development, a tool like tsx runs .ts files directly, with no separate build step. And since Node 22.18 and 23.6, Node can run .ts files itself by stripping the types. None of the last two type-check, so you still run tsc for that. Node's type stripping only accepts erasable syntax, so enums, namespaces and constructor parameter properties won't run. TypeScript's erasableSyntaxOnly option flags those in the editor.
- After: Compile with tsc to a dist folder and run node dist/index.js, the usual production setup. In development, a tool like tsx runs .ts files directly with no build step. Newer versions of Node can also run .ts files by stripping the types. The last two don't type-check, so you still run tsc for that.

**What is tsconfig.json, and which options matter most?**

- Before: It's the config file that tells the compiler which files belong to the project and how to check and emit them. The key options: strict turns on the important safety checks. target sets which JavaScript version to output. module and moduleResolution set how imports work, for example NodeNext for Node or bundler for Vite. lib says which built-in APIs exist, like DOM. jsx sets how JSX is handled. include picks the files. noEmit means only check and let another tool build. outDir says where compiled files go. Vite projects often have separate configs for app code and for tooling.
- After: It's the config file that tells the compiler which files to include and how strictly to check them. The options to know: strict turns on the safety checks, target sets the JavaScript version to output, and module settings control how imports work.

**What does strict mode turn on, and why should you use it?**

- Before: strict is one switch that enables a family of checks. strictNullChecks makes you handle null and undefined. noImplicitAny errors when a type would silently become any. strictFunctionTypes checks callback parameter types properly. useUnknownInCatchVariables types caught errors as unknown. strictPropertyInitialization checks that class fields are set. Without strict, TypeScript misses many of the bugs people adopt it for. It's the default for new projects, and since TypeScript 6.0 it's on even when tsconfig doesn't mention it. Turning it on later in a big codebase is painful, so start strict.
- After: strict is one switch that turns on a family of safety checks. The big ones are strictNullChecks, which makes you handle null and undefined, and noImplicitAny, which errors when a type would silently become any. Start new projects with it on.

**What does strictNullChecks do, and why is it the most valuable strict option?**

- Before: Without it, null and undefined can be assigned to any type, so const user: User = null compiles and you get "cannot read properties of undefined" at runtime, the most common JavaScript crash. With it, null and undefined are separate types: something that might be missing has to be typed as User | null or User | undefined, and TypeScript makes you check before using it. Array find, Map get, optional props and document.querySelector all return possibly undefined or null values, so this check catches real bugs constantly.
- After: It makes null and undefined their own types, so a value that might be missing must be typed User | null, and you have to check it before use. Without it, you get the classic "cannot read properties of undefined" crash at runtime.

**What is structural typing in TypeScript?**

- Before: TypeScript compares types by their shape, not their name. If an object has all the properties a type requires, with compatible types, it fits, even if it was never declared as that type and even if it has extra properties. type Point = { x: number; y: number }; const p = { x: 1, y: 2, label: "A" }; is accepted wherever a Point is expected. This differs from nominal typing in Java or C#, where a class must explicitly declare that it implements an interface. It's sometimes called static duck typing.
- After: TypeScript compares types by their shape, not their name. If an object has all the properties a type requires, it fits, even if it was never declared as that type and even if it has extra properties. This differs from Java or C#, where a class must explicitly declare the interface it implements. It's sometimes called static duck typing.

**What are .d.ts files and @types packages?**

- Before: A .d.ts declaration file contains only types, no code. It describes the shape of JavaScript code so TypeScript can check how you use it. Many libraries ship their own declarations. For those that don't, the community DefinitelyTyped project publishes them as @types packages, like @types/express or @types/node, installed as dev dependencies. If a package has no types at all, you can write declare module "some-lib"; to treat it as any, or write your own declarations. skipLibCheck skips checking .d.ts files, which speeds up builds.
- After: A .d.ts file contains only types, no code, and describes the shape of JavaScript code so TypeScript can check how you use it. Libraries without built-in types get them from community @types packages, like @types/express, installed as dev dependencies.

**What's the difference between type space and value space?**

- Before: Some names exist only at compile time and some exist at runtime. Types and interfaces live only in type space, so you can't log them or pass them to a function. Ordinary variables and functions live only in value space. Classes and enums are in both: a class is a runtime constructor and also the type of its instances. The typeof keyword bridges the two in a type position: type Config = typeof config; takes the type of a runtime value. An error like "'User' only refers to a type, but is being used as a value here" means you crossed that line.
- After: Types and interfaces exist only at compile time, so you can't log them or pass them to a function. Variables and functions exist at runtime. Classes are both. The error "'User' only refers to a type, but is being used as a value" means you mixed them up.

**What does import type do, and why do some projects require it?**

- Before: import type { User } from "./types"; imports only the type, and the whole line is removed when compiling, so the module isn't loaded at runtime. That matters because tools like Vite and esbuild compile each file alone and can't always tell whether an import is a type or a value. With verbatimModuleSyntax turned on, as in recent Vite templates, TypeScript requires type-only imports to be marked, either import type or the inline import { type User, getUser }, so the output is predictable. It also avoids accidental side effects and circular imports at runtime.
- After: import type { User } from "./types"; imports only the type, and it's removed when compiling, so nothing loads at runtime. Build tools that compile each file alone can't always tell types from values, so some projects require this marking.

**What changed in TypeScript 6 and TypeScript 7?**

- Before: TypeScript 6.0, released in early 2026, was the last version of the compiler written in TypeScript. It mainly cleaned up old options and changed defaults, for example strict now defaults to true. TypeScript 7.0, released in July 2026, is the same language with the compiler rewritten in Go. Full builds are often about 10 times faster, and the editor responds faster in big projects. The language and your code don't change. The main gap is the programmatic compiler API, which some tools depend on, and it's expected in 7.1.
- After: TypeScript 7 is the same language with the compiler rewritten in Go, so builds are much faster, often around 10 times, and the editor responds faster in big projects. Your code doesn't change. TypeScript 6 was the last version with the compiler written in TypeScript, and it mostly cleaned up old options and defaults.

**How would you add TypeScript to an existing JavaScript project?**

- Before: Do it gradually. Install typescript and the @types packages, and add a tsconfig with allowJs so .js and .ts files can live side by side. Then rename files to .ts one at a time, starting with leaf modules like utilities and shared types and working up to the files that import them. Turn on strict from the start if you can; otherwise enable its flags one by one. Use unknown rather than any for things you can't type yet, add a type-check step to CI, and don't let new code skip it. JSDoc comments with // @ts-check can type-check plain .js files too.
- After: Do it gradually. Install typescript and the @types packages, add a tsconfig with allowJs so .js and .ts files can live side by side, then rename files to .ts one at a time, starting with small utility files. Turn on strict early if you can, use unknown rather than any for things you can't type yet, and add a type-check step to CI.

**What are the downsides of TypeScript?**

- Before: You need a build step and config, and errors can be confusing at first. Writing types takes time, especially when prototyping. Complex generic types can be hard to read. Library types are sometimes wrong or out of date. The biggest trap is false confidence: types are erased, so data from APIs, forms and storage can still be the wrong shape at runtime unless you validate it. For anything beyond a small script, most teams find the earlier bug-catching, autocomplete and safe refactoring are well worth the cost.
- After: You need a build step and config, writing types takes time, and complex types can be hard to read. The biggest trap is false confidence: types are erased, so data from APIs can still be the wrong shape at runtime unless you validate it.

**How do you read a long TypeScript error message?**

- Before: Start with the first line, which names the problem, usually "Type A is not assignable to type B". A is what you have and B is what was expected. The indented lines below drill into why, and the last one usually names the exact property that doesn't match, so read down to it. Hover over the variables in your editor to see what TypeScript inferred, because often the inferred type isn't what you thought. In big errors, look for the property name and the two types being compared rather than reading every line.
- After: Start with the first line, which names the problem, usually "Type A is not assignable to type B", where A is what you have and B is what was expected. The last indented line usually names the exact property that doesn't match. Hover in your editor to see the inferred types.

**What does noUncheckedIndexedAccess do?**

- Before: Normally arr[5] on a string[] is typed string, even though the index might be out of range, and the same goes for lookups in a Record<string, T>. With noUncheckedIndexedAccess, index access returns string | undefined, so TypeScript makes you check that the element exists before using it. It catches off-by-one and missing-key bugs. It isn't part of strict, because it adds checks in loops where you know the index is valid. for...of loops and array methods like map aren't affected.
- After: Normally arr[5] on a string[] is typed string, even though the index might be out of range. With noUncheckedIndexedAccess, index access returns string | undefined, so you have to check before using it. It catches off-by-one and missing-key bugs, but it isn't part of strict because it adds extra checks in places where you know the index is valid.

**How does TypeScript help even when you write plain JavaScript?**

- Before: Editors like VS Code use the TypeScript language server for JavaScript files too. The autocomplete, go-to-definition, rename and hover info you get in .js files come from TypeScript reading the code and library types. Adding // @ts-check at the top of a .js file, or checkJs in a jsconfig or tsconfig, turns on real type errors, and JSDoc comments like /** @param {string} name */ supply types. Some libraries are written this way to avoid a build step while still shipping types.
- After: Editors like VS Code use TypeScript's language server for JavaScript files too, so you get autocomplete, go-to-definition and hover info in .js files. Adding // @ts-check at the top of a .js file turns on real type errors, and JSDoc comments like /** @param {string} name */ supply the types.

## Inference and Annotations (02-inference-and-annotations.md)

**What is type inference in TypeScript?**

- Before: TypeScript works out types from your code without you writing them. let count = 0 is a number, const names = ["a", "b"] is a string[], and a function's return type comes from its return statements. Hover over a variable in your editor to see what was inferred. Most well-written TypeScript has few annotations inside function bodies, because inference already gives precise types and the checker still catches mistakes like count = "five".
- After: TypeScript works out types from your code without you writing them. let count = 0 is a number and const names = ["a", "b"] is a string[]. Hover over a variable to see what was inferred. Because of this, most code needs few annotations.

**What is a type annotation, and when should you write one?**

- Before: An annotation is a type you write after a name: let name: string, or function add(a: number, b: number). Always annotate function parameters, because TypeScript can't guess what callers will pass and would fall back to any. Also annotate when a variable starts empty and gets filled later, like let user: User | null = null or const ids: string[] = []. And annotate when inference is too wide or too narrow for what you mean. For ordinary local variables with a value, let inference do it.
- After: An annotation is a type you write after a name: let name: string. Always annotate function parameters, because TypeScript can't guess what callers will pass. Also annotate variables that start empty, like let user: User | null = null.

**Should you annotate everything to make the code clearer?**

- Before: No. Annotating values TypeScript already infers is noise to read and maintain, and it can make types worse: annotating const status: string = "idle" throws away the precise literal type. A good rule of thumb is to annotate the boundaries: function parameters, exported functions and the types of public objects like props, API responses and database rows. Let inference handle the inside of functions. Annotate a return type when you want the function's contract checked at the definition.
- After: No. Annotating what TypeScript already infers is noise, and it can make types worse: const status: string = "idle" throws away the precise literal type. A good rule is to annotate the boundaries: function parameters, exported functions and public objects like props and API responses. Let inference handle the inside of functions.

**Why does let x = "hi" infer string, but const x = "hi" infer the type "hi"?**

- Before: That's called widening. A let variable can be reassigned, so TypeScript gives it the wider type string so you can store other strings later. A const can never change, so TypeScript keeps the exact literal type "hi". The same goes for numbers and booleans: const max = 10 has type 10. Literal types matter when a value is passed to something expecting a union like "GET" | "POST": a const works, but a let variable typed string doesn't.
- After: A let variable can be reassigned, so TypeScript gives it the wider type string. A const can never change, so it keeps the exact literal type "hi". This matters when passing a value to something expecting a union like "GET" | "POST".

**Why are an object's property types widened even when the object is declared with const?**

- Before: const only stops you reassigning the variable; the object's properties can still change. So const req = { method: "GET" } gives method the type string, not "GET". Passing req to a function that expects method: "GET" | "POST" then fails with "Type 'string' is not assignable". You can fix it by annotating the object with its type, by writing "GET" as const for that one property, by putting as const after the whole object, or by using satisfies with the expected type.
- After: const only stops you reassigning the variable; the object's properties can still change. So const req = { method: "GET" } gives method the type string, not "GET", and passing req to something that expects "GET" | "POST" fails. You can fix it by annotating the object with its type, or by adding as const after the object.

**What does as const do?**

- Before: It tells TypeScript to infer the narrowest possible type and make it read-only, all the way down. const ROLES = ["admin", "editor", "viewer"] as const gives a readonly tuple of those exact strings instead of string[]. Objects get readonly properties with literal values. It's used for config objects, lookup tables and constant lists, and it lets you derive a union from data you need at runtime anyway: type Role = (typeof ROLES)[number] is "admin" | "editor" | "viewer". It only affects types and does nothing at runtime.
- After: It tells TypeScript to infer the narrowest, read-only type. const ROLES = ["admin", "editor"] as const is a readonly tuple of those exact strings, not string[]. You can then derive a union from it: type Role = (typeof ROLES)[number].

**What does satisfies do, and how is it different from an annotation?**

- Before: value satisfies Type checks that the value matches the type but keeps the more precise type TypeScript inferred. An annotation replaces the inferred type with the one you wrote. const routes = { home: "/", profile: "/me" } satisfies Record<string, string> is checked to have only string values, but TypeScript still knows exactly which keys exist, so routes.hmoe is an error. With const routes: Record<string, string>, any key would be allowed. Use it for config and lookup objects. It was added in TypeScript 4.9.
- After: satisfies checks that a value matches a type but keeps the more precise type TypeScript inferred, while an annotation replaces it with the type you wrote. So with satisfies Record<string, string>, TypeScript still knows exactly which keys exist and catches routes.hmoe.

**What's the difference between a type annotation and a type assertion?**

- Before: An annotation, const user: User = {...}, asks TypeScript to check that the value really is a User. An assertion, const user = {} as User, tells TypeScript to trust you and skip that check, so it compiles even though every property is missing. Assertions don't convert or validate anything at runtime. Prefer annotations. Use as only when you genuinely know more than the compiler, for example document.getElementById("email") as HTMLInputElement, and even then the element might not exist.
- After: An annotation asks TypeScript to check that a value really is a User. An assertion, {} as User, tells it to trust you and skip the check, so it compiles even with every property missing. Prefer annotations, and use as only when you truly know better.

**When should you annotate a function's return type?**

- Before: Return types are inferred, so it's optional. Annotating helps when you want the error at the function rather than in every caller: with function getUser(): Promise<User>, forgetting a field shows up inside getUser. It's also good for exported functions and module APIs, where the return type is a contract you don't want to change by accident. Recursive functions need one. In large codebases it can also speed up type checking. For small internal helpers and callbacks, inference is fine.
- After: It's optional, since return types are inferred. Annotating helps when you want the error at the function rather than in every caller: with function getUser(): Promise<User>, forgetting a field shows up inside getUser. It's good for exported functions, where the return type is a contract. For small internal helpers and callbacks, inference is fine.

**What type does an empty array get, and why does it cause errors?**

- Before: It depends on where it appears. A plain let or const items = [] becomes an evolving array: TypeScript works out its type from what you push into it. But in many places it becomes never[], an array that can't hold anything, for example useState([]) or an object property { items: [] }. Pushing a string into it then errors with "Argument of type 'string' is not assignable to parameter of type 'never'". The fix is to say what the array will hold: const items: string[] = [] or useState<string[]>([]).
- After: It depends on where it appears. In places like useState([]) or an object property { items: [] }, it becomes never[], an array that can't hold anything, so pushing a string errors with "not assignable to parameter of type 'never'". The fix is to say what the array will hold: const items: string[] = [] or useState<string[]>([]).

**What is contextual typing?**

- Before: TypeScript infers a function's parameter types from where the function is used. In [1, 2, 3].map(n => n * 2), n is a number because map knows the array holds numbers. In onClick={e => ...}, e is already a mouse event. In a fetch callback, the parameter types come from the promise. That's why you rarely annotate callback parameters. The context is lost if you define the function separately, as in const handle = (e) => {}, and then the parameter needs an annotation or becomes an implicit any.
- After: TypeScript infers a function's parameter types from where it's used. In [1, 2, 3].map(n => n * 2), n is a number because map knows the array holds numbers. If you define the function separately, the context is lost and you need to annotate.

**What are the basic types in TypeScript, and why should you write string and not String?**

- Before: The primitives match JavaScript's: string, number (no separate integer or float types), boolean, bigint, symbol, null and undefined. On top of those come arrays like string[], object types, unions and literal types, and the special types any, unknown, never and void. Always use the lowercase names. String, Number and Boolean with capitals refer to the wrapper objects JavaScript creates with new String("x"), which you almost never want, and the type checker treats them differently from the primitives.
- After: The primitives match JavaScript's: string, number (no separate integer type), boolean, bigint, symbol, null and undefined. On top come arrays like string[], object types, unions, and special types like any, unknown, never and void. Always use lowercase string, not String: the capitalized names refer to wrapper objects you almost never want.

**How does TypeScript infer the return type of an async function?**

- Before: An async function always returns a promise, so if the body returns a User, the inferred return type is Promise<User>. If it returns nothing, the type is Promise<void>. When you await it, you get the User back. If you annotate an async function, the annotation must be a Promise type: writing async function getUser(): User is an error. Inside, a return statement only needs to return a User, and TypeScript wraps it for you.
- After: An async function always returns a promise, so if the body returns a User, the inferred return type is Promise<User>. If you annotate it, the annotation must be a Promise type: async function getUser(): User is an error. Inside, you just return a User and TypeScript wraps it for you.

## Unions, Literal Types and Enums (03-unions-literal-types-and-enums.md)

**What is a union type?**

- Before: A union, written A | B, means a value can be any one of those types: let id: string | number. Because TypeScript doesn't know which one you have, you can only use what all the members share. id.toString() works, but id.toUpperCase() is an error until you narrow it with a check like if (typeof id === "string"). Unions are how TypeScript models values that vary, like a value that might be missing (User | undefined) or a function that accepts more than one input type.
- After: A union, written A | B, means a value can be any one of those types: let id: string | number. Because TypeScript doesn't know which one you have, you can only use what both share until you narrow it with a check like if (typeof id === "string"). Unions model values that vary, like a value that might be missing (User | undefined).

**What is a literal type?**

- Before: A literal type is a single exact value used as a type: "GET", 404 or true. On their own they're rarely useful, but combined into a union they describe a fixed set of allowed values: type Method = "GET" | "POST" | "PUT" | "DELETE"; type Size = "sm" | "md" | "lg". Then const m: Method = "GTE" is a compile error. They're the TypeScript way to model a set of options, like statuses, roles, variants of a button or the type field of an action.
- After: A literal type is a single exact value used as a type: "GET", 404 or true. Combined into a union they describe a fixed set of allowed values: type Method = "GET" | "POST" | "PUT" | "DELETE". Then const m: Method = "GTE" is a compile error. They're the TypeScript way to model statuses, roles and button variants.

**Why use a union of string literals instead of just string?**

- Before: string accepts anything, including typos like "pendng" and values the rest of the code doesn't handle. A union like type Status = "pending" | "shipped" | "delivered" gives you autocomplete, turns typos into compile errors, and lets TypeScript check that a switch handles every status. When you add a new status, the compiler points you to every place that needs updating. It also documents the allowed values right in the type.
- After: string accepts anything, including typos like "pendng". A union like type Status = "pending" | "shipped" | "delivered" gives autocomplete and turns typos into compile errors. When you add a new status, the compiler points you to every place that needs updating.

**What is a discriminated union?**

- Before: A discriminated union is a union of object types that all share one property with a different literal value in each, usually called kind, type or status. type Shape = { kind: "circle"; radius: number } | { kind: "square"; size: number }. Checking the shared property narrows the whole object: inside if (shape.kind === "circle"), TypeScript knows radius exists. It's the main pattern for modeling things with different shapes: API results, reducer actions, form steps or payment methods.
- After: It's a union of object types that share one property with a different literal value in each, like kind: "circle" or kind: "square". Checking that property narrows the whole object, so inside if (shape.kind === "circle") TypeScript knows radius exists. It's used for API results and reducer actions.

**How would you type the loading, success and error states of a data fetch?**

- Before: Use a discriminated union instead of separate isLoading, data and error variables: type State = { status: "loading" } | { status: "success"; data: User[] } | { status: "error"; message: string }. With separate booleans you can end up loading and errored at once, or with success but no data. With the union, those impossible states can't be written, and checking status narrows the type so data is only available after success. This idea is often called making impossible states impossible.
- After: Use a discriminated union instead of separate isLoading, data and error variables: type State = { status: "loading" } | { status: "success"; data: User[] } | { status: "error"; message: string }. Impossible states, like loading and errored at once, can't be written, and data only exists after success.

**How do you make TypeScript check that a switch handles every case of a union?**

- Before: Add an exhaustiveness check in the default branch: default: { const unreachable: never = shape; throw new Error(`Unhandled: ${unreachable}`); }. If every member was handled, shape has been narrowed to never there and the line compiles. If someone adds a new member to the union and forgets a case, shape is that new type, which can't be assigned to never, so the build fails right at the switch. Writing shape satisfies never in the default does the same check.
- After: Add an exhaustiveness check in the default branch: default: { const unreachable: never = shape; throw new Error("Unhandled case"); }. If every member was handled, shape is never there and it compiles. If someone adds a new member and forgets a case, shape is that new type, which can't be assigned to never, so the build fails right at the switch.

**What are enums in TypeScript, and why do many teams avoid them?**

- Before: enum Role { Admin = "ADMIN", User = "USER" } defines a set of named constants, and unlike most TypeScript it generates a real JavaScript object. That makes enums non-erasable: Node's built-in type stripping and the erasableSyntaxOnly option reject them. Numeric enums also add a reverse mapping from numbers back to names, which surprises people. String enums can't be passed a plain matching string, so callers must import the enum. Most modern code uses a string literal union, or an as const object when the values are also needed at runtime.
- After: An enum like enum Role { Admin = "ADMIN" } defines named constants, and unlike most TypeScript it generates real JavaScript code. Many teams avoid it and use a string literal union instead, or an as const object when they need the values at runtime.

**How do you get a union type from an array or object of constants?**

- Before: Mark the data as const and derive the type from it, so the runtime values and the type can't drift apart. From an array: const ROLES = ["admin", "user"] as const; type Role = (typeof ROLES)[number]; gives "admin" | "user", and ROLES can still be used for a dropdown. From an object: const STATUS = { Open: "open", Closed: "closed" } as const; type Status = (typeof STATUS)[keyof typeof STATUS]; gives "open" | "closed", and type StatusKey = keyof typeof STATUS gives the keys.
- After: Mark the data as const and derive the type from it, so the values and the type can't drift apart: const ROLES = ["admin", "user"] as const; type Role = (typeof ROLES)[number]; gives "admin" | "user", and ROLES still works for a dropdown.

**What's the difference between (string | number)[] and string[] | number[]?**

- Before: (string | number)[] is one array that can mix both, like ["a", 1, "b"]. string[] | number[] is either an array of only strings or an array of only numbers, never mixed. The parentheses matter: string | number[] without them means a single string or an array of numbers. Which one you want depends on the data, and the second one is harder to work with because array methods have to handle both possible array types.
- After: (string | number)[] is one array that can mix both, like ["a", 1, "b"]. string[] | number[] is either an array of only strings or an array of only numbers, never mixed. The parentheses matter: string | number[] without them means a single string or an array of numbers.

**What are template literal types?**

- Before: They build string types with the same backtick syntax as template strings. type Size = "sm" | "lg"; type Side = "top" | "bottom"; type Spacing = `${Side}-${Size}` produces "top-sm" | "top-lg" | "bottom-sm" | "bottom-lg". You can also describe patterns like type EventName = `on${string}` or type Id = `user_${number}`. They're mostly used in libraries and design-system props, so at junior level it's enough to recognize and read them.
- After: They build string types with backticks: type Side = "top" | "bottom"; type Pos = `${Side}-left` gives "top-left" | "bottom-left". You can also describe patterns like `on${string}`. They show up mostly in libraries, so at junior level it's enough to recognize them.

**How do null and undefined fit into union types?**

- Before: With strictNullChecks, null and undefined are their own types, so a value that might be missing must say so: User | null or string | undefined. Optional properties and parameters, written name?: string, add undefined for you. Teams usually pick a convention: undefined for "not set" (optional props, missing keys, find() results) and null for "deliberately empty", which matches JSON and SQL, where a column or field can be null. Either way, TypeScript forces a check before you use the value.
- After: With strictNullChecks, null and undefined are their own types, so a value that might be missing must say so: User | null or string | undefined. TypeScript then forces a check before you use it. Teams often use undefined for "not set" and null for "deliberately empty".

## any, unknown, never and void (04-any-unknown-never-and-void.md)

**What is the any type, and why should you avoid it?**

- Before: any switches off type checking for a value. You can call any method on it, read any property and assign it anywhere, and TypeScript won't complain, so mistakes like user.nmae or calling a function that doesn't exist only show up at runtime. It also removes autocomplete. Using any is like writing plain JavaScript in that spot, but with a type that looks safe to anyone reading it. Lint rules like @typescript-eslint/no-explicit-any flag it.
- After: any switches off type checking for a value. You can call any method on it or read any property, and TypeScript won't complain, so mistakes like user.nmae only show up at runtime, and you lose autocomplete. It's like writing plain JavaScript in that spot, but with a type that looks safe to anyone reading it.

**How does any spread through a codebase?**

- Before: Anything you get from an any is also any. If const data: any = await res.json(), then data.user, data.user.name and anything you compute from them are all any, and passing them into typed functions is accepted without checks. A single any from res.json(), JSON.parse or an untyped library can quietly disable checking along a whole chain of code. That's why you stop it at the source: type the result as unknown, or validate it, as soon as it enters your code.
- After: Anything you get from an any is also any. If const data: any = await res.json(), then data.user.name and anything computed from it are also any, so checking is quietly off along a whole chain of code. That's why you stop it at the source: type the result as unknown, or validate it, as soon as it enters your code.

**What is unknown, and how is it different from any?**

- Before: Both can hold any value, but unknown is the safe version. With any you can do anything without checks. With unknown you can do nothing until you narrow it: data.name is an error until you prove what data is with typeof, instanceof, a type guard or a validation library like Zod. Use unknown for values whose type you truly don't know yet: parsed JSON, API responses, caught errors and generic "accept anything" parameters.
- After: Both can hold any value, but unknown is the safe version. With any you can do anything unchecked. With unknown you can do nothing until you narrow it with typeof, instanceof or a validation library. Use it for parsed JSON, API responses and caught errors.

**When is using any acceptable?**

- Before: In a few deliberate cases: while migrating a JavaScript codebase, to get it compiling before you type it properly; in quick prototypes and some test mocks; and for a gap in a third-party library's types that would be very hard to model. Even then, prefer unknown when you can, keep the any as local as possible, and leave a comment explaining why. Many teams allow it only with a lint rule override on that line, so every use is visible in code review.
- After: In a few deliberate cases: while migrating a JavaScript codebase, to get it compiling before you type it properly; in quick prototypes and test mocks; or for a gap in a third-party library's types that's hard to model. Even then, prefer unknown when you can, keep any as local as possible, and leave a comment explaining why.

**What does noImplicitAny do?**

- Before: When TypeScript can't work out a type, for example an unannotated function parameter, it falls back to any. noImplicitAny turns that silent fallback into an error, "Parameter 'x' implicitly has an 'any' type", so you have to write the type or use contextual typing. It's part of strict. You can still write any explicitly, but then it's a visible choice rather than an accident.
- After: When TypeScript can't work out a type, like an unannotated function parameter, it falls back to any. noImplicitAny turns that silent fallback into an error, so you have to write the type. It's part of strict.

**What is the never type?**

- Before: never is the type with no values: something that can't happen. A function that always throws or never finishes returns never. It's what's left when narrowing removes every possibility, which is how exhaustiveness checks work: after handling every case of a union, the variable is never. Impossible combinations also produce it, like string & number. If you see never in an error, like "not assignable to parameter of type 'never'", it usually means an empty array was inferred as never[] or a type was narrowed further than you expected.
- After: never is the type with no values: something that can't happen. A function that always throws returns never. It's also what's left when narrowing removes every possibility, which is how exhaustiveness checks work. If you see never in an error like "not assignable to parameter of type 'never'", it usually means an empty array was inferred as never[].

**What's the difference between void and undefined?**

- Before: void is used as a return type to mean that callers shouldn't use the result: function logIt(msg: string): void. undefined is an actual value's type. The difference shows up with callback types: a function type returning void accepts functions that do return something. That's why nums.forEach(n => results.push(n)) is fine, even though push returns a number and forEach expects a callback returning void. The returned value is simply ignored.
- After: void is used as a return type to mean callers shouldn't use the result: function logIt(msg: string): void. undefined is the type of an actual value. A callback typed to return void can be given a function that returns something, which is why nums.forEach(n => results.push(n)) is fine: the returned value is simply ignored.

**What's the difference between @ts-ignore and @ts-expect-error?**

- Before: Both comments silence the type error on the next line. @ts-ignore stays silent forever, even after the problem is fixed, so it can hide new errors later. @ts-expect-error is itself an error if the next line has no type error, so once the underlying problem is fixed (for example a library updates its types), TypeScript tells you to remove the comment. Prefer @ts-expect-error with a short reason, and treat both as a last resort after a proper type or a narrow cast.
- After: Both comments silence the type error on the next line. @ts-ignore stays silent forever, even after the problem is fixed. @ts-expect-error becomes an error itself if the next line has no type error, so TypeScript tells you to remove it once the problem is fixed. Prefer @ts-expect-error with a short reason, and treat both as a last resort.

**What's the difference between object, {} and Object as types?**

- Before: {} means any value that isn't null or undefined, so even strings and numbers fit, which surprises people. object means any non-primitive value: objects, arrays and functions. Object with a capital O behaves almost like {}, and lint rules warn against both. To say "some object with keys I don't know", use Record<string, unknown>. To accept truly anything, use unknown. For a specific shape, write the shape out.
- After: object means any non-primitive value: objects, arrays and functions. {} means anything that isn't null or undefined, so even strings fit, which surprises people. Avoid both: use Record<string, unknown> for an object with unknown keys, or unknown for truly anything.

## Objects, Arrays and Tuples (05-objects-arrays-and-tuples.md)

**How do you describe the shape of an object in TypeScript?**

- Before: List its properties and their types: type User = { id: number; name: string; email: string; avatarUrl?: string }. Then annotate values with it: const u: User = {...}. TypeScript checks that required properties are present with the right types, and it gives autocomplete on u. You can write the shape inline for one-off use, like function greet(user: { name: string }), but give it a name once it's reused. Properties can hold other object types, arrays and unions.
- After: List its properties and their types: type User = { id: number; name: string; avatarUrl?: string }. Then annotate values with it: const u: User = {...}. TypeScript checks the required properties are present and gives autocomplete. Give the shape a name once it's reused.

**What does an optional property mean, and how is it different from a property typed as string | undefined?**

- Before: email?: string means the property can be left out entirely: { name: "Ana" } is a valid object. email: string | undefined means the property must be written, but its value can be undefined: { name: "Ana", email: undefined }. When you read either one you get string | undefined and must check it. Use ? for genuinely optional fields like optional props. Use | undefined when you want callers to pass the field explicitly so they can't forget it.
- After: email?: string means the property can be left out entirely. email: string | undefined means the property must be written, but can be undefined. Reading either gives string | undefined, so you must check it. Use ? for genuinely optional fields.

**What does readonly do on a property or an array?**

- Before: readonly id: number makes assigning to that property a compile error. Readonly<User> makes every property readonly, and readonly string[] (or ReadonlyArray<string>) removes methods that change the array, like push and sort. It's a good fit for props, state and config, where you shouldn't be changing things in place anyway. Two limits: it's compile-time only, so nothing stops changes at runtime, and it's shallow, so a readonly property that holds an object can still have that object's own properties changed.
- After: readonly id: number makes assigning to that property a compile error, and readonly string[] removes methods like push and sort. It's good for props and config. It's compile-time only and shallow, so nested objects can still be changed.

**How do you type an array, and what is a tuple?**

- Before: An array of one type is written string[] or Array<string>, and an array of objects is User[]. A tuple is an array with a fixed length where each position has its own type: let entry: [string, number] = ["age", 30]. Positions can be labeled for readability, [name: string, age: number]. useState returns a tuple, which is why const [count, setCount] gets precise types. TypeScript infers array literals as arrays, not tuples, so a function returning [value, setValue] needs as const or a return type annotation.
- After: An array of one type is string[]. A tuple is an array with a fixed length where each position has its own type: let entry: [string, number] = ["age", 30]. useState returns a tuple, which is why const [count, setCount] gets precise types.

**What is an index signature, and when do you use one?**

- Before: An index signature types an object used as a dictionary, where you don't know the keys ahead of time: type Scores = { [name: string]: number }. Record<string, number> means the same thing and is more common. Reading a key returns number even if the key doesn't exist, unless noUncheckedIndexedAccess is on, so check for undefined when keys might be missing. If you add and remove keys often or need non-string keys, a Map<string, number> is often a better choice.
- After: An index signature types an object used as a dictionary with unknown keys: type Scores = { [name: string]: number }. Record<string, number> means the same and is more common. Reading a missing key still types as number, so check for undefined.

**What is Record<K, V>, and when is it useful?**

- Before: Record<K, V> is an object type whose keys are K and whose values are V. With string keys it's a dictionary: Record<string, User>. With a union of literal keys it's exhaustive: const labels: Record<Status, string> = { pending: "Pending", shipped: "Shipped" } must have an entry for every status, so adding a new status to the union causes a compile error until you add its label. That makes it great for lookup tables, like colors per role or icons per type.
- After: Record<K, V> is an object type with keys K and values V. With string keys it's a dictionary. With a union of keys it's exhaustive: Record<Status, string> must have an entry for every status, so adding a status causes an error until you add its label.

**What are excess property checks?**

- Before: When you assign an object literal directly to a typed variable or parameter, TypeScript errors on properties the type doesn't have: const u: User = { name: "Ana", emial: "a@b.c" } catches the typo. This check only applies to fresh object literals. If you build the object first and assign the variable, extra properties are allowed, because structural typing only requires that the needed properties exist. So excess property checks are a typo-catcher, not a guarantee that objects contain nothing extra.
- After: When you assign an object literal directly to a typed variable, TypeScript errors on properties the type doesn't have, which catches typos like emial. It only applies to fresh object literals: build the object first and extra properties are allowed.

**Why does Object.keys(obj) return string[] instead of the object's own keys?**

- Before: Because of structural typing, an object typed as { a: number; b: number } might have extra properties at runtime, so TypeScript can't promise that every key is "a" or "b". Object.keys and for...in therefore give you plain strings, and then obj[key] errors because a string can't index the type. When you know the object has exactly those keys, for example a constant you defined, cast with Object.keys(obj) as (keyof typeof obj)[]. Or use Object.entries, which gives you each value directly.
- After: An object typed { a: number } might have extra properties at runtime, so TypeScript can't promise every key is "a". Object.keys gives string[], and then obj[key] errors. If you know the exact keys, cast: Object.keys(obj) as (keyof typeof obj)[].

**How do you type Maps and Sets?**

- Before: Pass the key and value types to the constructor: const usersById = new Map<string, User>(); const seen = new Set<number>(). Without them, an empty new Map() is a Map<any, any>, which loses checking. If you pass initial entries, the types are inferred. map.get(id) returns User | undefined, because the key might not be there, even right after has(id), so check the result of get itself rather than calling has first.
- After: Pass the key and value types: new Map<string, User>() and new Set<number>(). Without them, an empty new Map() is Map<any, any>. map.get(id) returns User | undefined, so check the result before using it.

**How do you get the type of a property or an array element from an existing type?**

- Before: Use an indexed access type, which reads a type the same way you read a value. User["address"] is the type of User's address property, and User["role"] might give "admin" | "user". For arrays, Item[] indexed with [number] gives the element type: type Product = ProductsResponse["items"][number]. It's useful when a library or an API type gives you a big nested type and you need one piece of it, without copying it out by hand.
- After: Use an indexed access type, which reads a type the way you read a value: User["address"] is the type of the address property. For arrays, index with [number] to get the element type: ProductsResponse["items"][number].

**How should you organize types for nested data?**

- Before: Name the pieces and compose them instead of writing one giant inline type: type Address = {...}; type OrderItem = { productId: string; quantity: number }; type Order = { id: string; items: OrderItem[]; shippingAddress: Address }. Each piece can be reused, for example Address on both User and Order, and named types make error messages shorter and easier to read. Keep shared types in one place, such as a types.ts file next to the feature or a shared folder, and export them.
- After: Name the pieces and compose them instead of writing one giant inline type: type OrderItem = {...}; type Order = { id: string; items: OrderItem[]; shippingAddress: Address }. Pieces can be reused and error messages get shorter. Keep shared types in one exported place.

## Interfaces, Type Aliases and Intersections (06-interfaces-type-aliases-and-intersections.md)

**What is an interface in TypeScript?**

- Before: An interface names the shape of an object: interface User { id: number; name: string; greet(): string }. You use it like any type, to annotate variables, parameters and return values. An interface can extend others, interface Admin extends User { permissions: string[] }, and a class can promise to match one with implements. Like all types, interfaces are erased at compile time, so they cost nothing at runtime and can't be checked with instanceof.
- After: An interface names the shape of an object: interface User { id: number; name: string }. It can extend others, and a class can promise to match one with implements. Like all types, it's erased at compile time, so it costs nothing at runtime.

**What is a type alias?**

- Before: A type alias gives a name to any type, with type Name = .... Unlike an interface, it isn't limited to object shapes. It can name a union (type Status = "open" | "closed"), a primitive (type UserId = string), a tuple (type Pair = [string, number]), a function type (type Handler = (e: Event) => void), or a type built with utility or mapped types. An alias doesn't create a new type, it's just another name, so a UserId and any other string are interchangeable.
- After: A type alias gives a name to any type, with type Name = .... Unlike an interface, it isn't limited to object shapes: it can name a union, a tuple or a function type. It's just another name, not a new type.

**What's the difference between an interface and a type alias, and which should you use?**

- Before: For plain object shapes they're nearly interchangeable. Differences: only type can describe unions, tuples, primitives and mapped types. Interfaces can be reopened with declaration merging and extended with extends, which reports conflicting properties clearly. Error messages sometimes show interface names more neatly. Many teams use type for almost everything and interface for object shapes that others extend, like public library APIs. The honest interview answer is that both work and the important thing is following one convention across the codebase.
- After: For plain object shapes they're nearly interchangeable. Only type can describe unions and tuples, while interfaces can be extended and reopened with declaration merging. The honest answer: both work, so follow one convention across the codebase.

**What is declaration merging?**

- Before: If you declare two interfaces with the same name in the same scope, TypeScript merges them into one with all the properties. Type aliases can't do this, and a duplicate type name is an error. Merging is how you add to types you don't own: library definitions for Express's Request, the browser's Window, or environment variables are interfaces precisely so apps can add properties to them. The downside is that an accidental duplicate name merges silently instead of erroring.
- After: If you declare two interfaces with the same name, TypeScript merges them into one. Type aliases can't do this. It's how you add properties to types you don't own, like Express's Request. The downside is that an accidental duplicate name merges silently.

**How do you extend one object type with another?**

- Before: With interfaces, use extends: interface Admin extends User { permissions: string[] }. With type aliases, use an intersection: type Admin = User & { permissions: string[] }. They produce the same shape in normal cases. The difference shows when properties conflict: extends reports an error right at the declaration, while & silently combines them, possibly into never. An interface can also extend a type alias, as long as the alias describes an object shape.
- After: With interfaces, use extends: interface Admin extends User { permissions: string[] }. With type aliases, use an intersection: type Admin = User & { permissions: string[] }. The difference shows with conflicting properties: extends errors right away, while & silently combines them.

**What is an intersection type?**

- Before: A & B is a type that has everything from both A and B, so a value must satisfy both at once. It's used to combine object types: type WithTimestamps = { createdAt: string; updatedAt: string }; type Post = PostFields & WithTimestamps. It's common in React to add your own props to a native element's props: type Props = ComponentProps<"button"> & { variant: "primary" | "ghost" }. Intersections of primitives, like string & number, can't have any value and become never.
- After: A & B is a type that has everything from both A and B, so a value must satisfy both. It combines object types: type Post = PostFields & WithTimestamps. In React it's common for adding your own props to a native element's props.

**Why does a union of two object types give you fewer usable properties, while an intersection gives you more?**

- Before: The names describe sets of values, not sets of properties. A union A | B allows more values: anything that is an A or a B. But you don't know which one you have, so you can only use the properties they share until you narrow. An intersection A & B allows fewer values: only ones that are both. Those values are guaranteed to have every property of A and of B. So more possible values means fewer guaranteed properties, and fewer possible values means more guaranteed properties.
- After: A union A | B allows more values, but you don't know which one you have, so you can only use the properties they share. An intersection A & B allows only values that are both, so every property of A and B is guaranteed. More possible values means fewer guaranteed properties.

**What happens when you intersect object types with conflicting properties?**

- Before: TypeScript intersects the property types too. { id: string } & { id: number } gives id the type string & number, which is never, so no real value can satisfy the whole type, and the error only appears later when you try to create one. That's one reason extends is safer for building on a type: interface B extends A reports the conflict immediately. If you need to change a property's type, remove it first: Omit<User, "id"> & { id: number }.
- After: TypeScript intersects the property types too. { id: string } & { id: number } gives id the type never, so no real value can satisfy it. interface extends reports this conflict immediately, which is why it's safer for building on a type.

**How does a class use an interface with implements?**

- Before: class EmailService implements Notifier { send(msg: string) {...} } makes TypeScript check that the class has everything the interface requires, and report anything that's missing or has the wrong type. A class can implement several interfaces. implements is only a check: it doesn't add any code, and it doesn't change the class's own type. Because of structural typing, any object with the right shape is accepted where a Notifier is expected, whether or not its class says implements.
- After: implements makes TypeScript check that a class has everything an interface requires and report anything missing. It's only a check and adds no code. Because of structural typing, any object with the right shape is accepted anyway, whether or not its class says implements.

**What do public, private and protected do in TypeScript, and how do they differ from #private fields?**

- Before: They're access modifiers that TypeScript checks at compile time. public is the default and means usable anywhere, private means only inside the class, and protected means the class and its subclasses. But they're erased, so in the running JavaScript a private field is an ordinary property anyone can read. JavaScript's own #field syntax is enforced by the runtime: outside code truly can't access it. readonly prevents reassignment after the constructor. Use #private when the privacy has to be real.
- After: public (the default), private and protected are checked at compile time only. In the running JavaScript a private field is an ordinary property anyone can read. JavaScript's own #field syntax is enforced at runtime, so use it when privacy has to be real.

**What are parameter properties, and why do some teams avoid them?**

- Before: Parameter properties are a TypeScript shorthand: constructor(private readonly db: Database) {} declares a field, and assigns the constructor argument to it, in one place. It's common in frameworks like Angular and NestJS. Because it makes TypeScript generate assignment code rather than just removing types, it isn't erasable syntax: Node's built-in type stripping won't run it, and the erasableSyntaxOnly option reports it. Teams that want plain type stripping declare the field and assign it in the constructor instead.
- After: constructor(private readonly db: Database) {} is a shorthand that declares a field and assigns the argument in one place. It's common in Angular and NestJS. Because it generates code instead of just removing types, tools that only strip types can't run it, so some teams avoid it.

## Functions (07-functions.md)

**How do you type a function's parameters and return value?**

- Before: Put a type after each parameter and, optionally, after the parameter list for the return: function add(a: number, b: number): number { return a + b; }. Arrow functions work the same way: const add = (a: number, b: number): number => a + b. Parameters need types, because TypeScript can't infer them from inside the function. The return type is inferred if you leave it out. Calling add("1", 2) or add(1) is then a compile error.
- After: Put a type after each parameter and, optionally, after the parameter list for the return: function add(a: number, b: number): number { return a + b; }. Parameters need types, since TypeScript can't infer them. The return type is inferred if you leave it out.

**How do you write the type of a function itself?**

- Before: Use a function type expression: type Formatter = (value: number) => string. Then const toPrice: Formatter = v => `$${v.toFixed(2)}` gets its parameter type from the annotation. Function types are mostly used for callbacks and props, like onChange: (value: string) => void, and for methods in object types, like { format(value: number): string }. The parameter names in a function type are only labels for readability; they don't have to match the implementation.
- After: Use a function type expression: type Formatter = (value: number) => string. A function assigned to that type gets its parameter types from it. Function types are mostly used for callbacks and props, like onChange: (value: string) => void.

**How do you type optional and default parameters?**

- Before: An optional parameter takes a ?: function greet(name: string, greeting?: string). Inside, greeting is string | undefined, so you must handle the missing case. A default value makes it optional and gives it a type: function greet(name: string, greeting = "Hello") makes greeting a string inside. Optional parameters have to come after the required ones. For several optional settings, an options object, like greet(name, { greeting, punctuation }), is easier to read than a long list of optional parameters.
- After: An optional parameter takes a ?: function greet(name: string, greeting?: string). Inside, greeting is string | undefined, so you must handle the missing case. A default value, greeting = "Hello", makes it optional and gives it the type string.

**How do you type rest parameters?**

- Before: A rest parameter collects the remaining arguments into an array, so annotate it as an array: function sum(...nums: number[]): number. Calls like sum(1, 2, 3) are checked, and spreading an array in, sum(...values), needs values to be a number[]. Rest parameters can also be typed as tuples when the position of each argument matters, for example (...args: [string, number]).
- After: A rest parameter collects the remaining arguments into an array, so annotate it as an array: function sum(...nums: number[]): number. Calls like sum(1, 2, 3) are then checked.

**How do you type a destructured object parameter, and what's the common mistake?**

- Before: The type goes after the whole pattern: function createUser({ name, age }: { name: string; age?: number }), or better, with a named type, ({ name, age }: NewUser). The common mistake is writing function f({ name: string }), which isn't a type at all. In destructuring syntax it means "take the name property and rename it to a variable called string". TypeScript usually reports an implicit any, which is a hint that the type is in the wrong place. Defaults go inside the pattern: ({ name, age = 18 }: NewUser).
- After: The type goes after the whole pattern: function createUser({ name, age }: { name: string; age?: number }), or use a named type. The common mistake is { name: string }, which isn't a type: in destructuring it means rename name to a variable called string.

**How do you type a callback parameter?**

- Before: Write the callback's function type where the parameter is declared: function fetchUsers(onDone: (users: User[]) => void). Callers can then pass an inline function whose parameters are typed through context: fetchUsers(users => console.log(users.length)). Callbacks with fewer parameters than the type lists are allowed. That's why [1, 2].map(n => n * 2) works even though map passes (value, index, array), and why the parameter names don't have to match.
- After: Write the callback's function type where the parameter is declared: function fetchUsers(onDone: (users: User[]) => void). Callers can then pass an inline function, and its parameters are typed through context, so you don't annotate them.

**How do you type an async function?**

- Before: Its return type is a Promise of whatever it returns: async function getUser(id: string): Promise<User> { const res = await fetch(`/api/users/${id}`); return res.json(); }. Awaiting it gives you a User. If it returns nothing, the type is Promise<void>. Be careful with this example: res.json() returns any, so TypeScript accepts it as a User without checking anything. The annotation documents what you expect, and runtime validation is what actually makes it true.
- After: Its return type is a Promise of whatever it returns: async function getUser(id: string): Promise<User>. Awaiting it gives a User. Careful: res.json() returns any, so TypeScript accepts it as a User without checking. Runtime validation is what makes it true.

**What are function overloads, and when would you use them?**

- Before: Overloads let one function have several call signatures, so its return type can depend on its arguments. You write the signatures, then one implementation that handles all of them: function parse(input: string): Data; function parse(input: string[]): Data[]; function parse(input: string | string[]) {...}. Callers see only the signatures. The implementation isn't checked closely against each one, so overloads can hide mistakes. A union parameter or a generic is usually simpler, so use overloads only when the output type really depends on the input.
- After: Overloads give one function several call signatures, so the return type can depend on the arguments: function parse(input: string): Data; function parse(input: string[]): Data[]; followed by one implementation. A union or generic is usually simpler, so use overloads only when needed.

**What return type should a function have when it might not find a result?**

- Before: Put the missing case in the return type, for example function findUser(id: string): User | undefined, the same way Array find works. Callers then have to check for undefined before using the result, so the missing case can't be forgotten. The alternative is throwing an error when nothing is found, which suits cases where a missing value is truly exceptional, like a required config value. Choose one deliberately; the type of each version tells callers which they're dealing with.
- After: Put the missing case in the return type: function findUser(id: string): User | undefined, like Array find. Callers then have to check for undefined, so it can't be forgotten. Throwing an error is the alternative when a missing value is truly exceptional.

**What's the return type of a function that always throws?**

- Before: never, because it never returns normally. function fail(message: string): never { throw new Error(message); }. When a never-returning function is called, TypeScript knows the code after it can't run, which helps narrowing: const user = users.find(...) ?? fail("missing") gives user the type User. Arrow functions and function expressions that only throw are inferred as never. Function declarations are inferred as void, so annotate : never on them explicitly.
- After: never, because it never returns normally: function fail(message: string): never { throw new Error(message); }. TypeScript knows code after a call to it can't run, so const user = users.find(...) ?? fail("missing") gives user the type User.

## Narrowing and Type Guards (08-narrowing-and-type-guards.md)

**What is narrowing in TypeScript?**

- Before: Narrowing is TypeScript following your checks to work out a more specific type inside a branch. Given id: string | number, inside if (typeof id === "string") TypeScript knows id is a string, and in the else branch it knows it's a number. It follows if statements, early returns, switch cases, ternaries, && and ||, and assignments, which is called control flow analysis. You don't change the type yourself; you write ordinary JavaScript checks and TypeScript reads them.
- After: Narrowing is TypeScript following your checks to work out a more specific type inside a branch. Given id: string | number, inside if (typeof id === "string") it knows id is a string, and in the else branch a number. You just write ordinary JavaScript checks.

**Which checks does TypeScript understand for narrowing?**

- Before: typeof x === "string" for primitives (also "number", "boolean", "function", "undefined" and "object"). Truthiness, as in if (user). Equality with === or !==, including against null and undefined. The in operator, "email" in contact. instanceof for classes, like error instanceof Error or value instanceof Date. Array.isArray(x). Checking a discriminant property, like if (result.status === "success"). And user-defined type predicates and assertion functions for checks it can't see into.
- After: typeof for primitives, truthiness, === against null or undefined, the in operator, instanceof for classes, Array.isArray, and checking a discriminant property like result.status === "success". For anything else, you can write your own type predicate.

**What are the pitfalls of narrowing with truthiness checks?**

- Before: if (value) removes null and undefined, but it also skips 0, "", false and NaN, which are often valid values. if (count) treats a count of 0 as missing, and if (name) treats an empty string the same as no name. When zero or empty is a real value, check explicitly: if (count !== undefined) or if (count != null). Another trap is that typeof null is "object", so typeof x === "object" doesn't rule out null; TypeScript knows this and still includes null in that branch.
- After: if (value) removes null and undefined, but it also skips 0, "" and false, which are often valid values. if (count) treats a count of 0 as missing. When zero or empty is real, check explicitly: if (count !== undefined).

**How does the in operator narrow a type?**

- Before: "property" in value checks at runtime whether an object has that property, and TypeScript narrows a union to the members that declare it. Given type Contact = { email: string } | { phone: string }, inside if ("email" in contact) the contact is the email kind. It's useful for unions of object types that have no shared discriminant property. If you control the types, adding a discriminant like kind is usually clearer and safer, because in only checks that a key is present.
- After: "email" in contact checks at runtime whether the object has that property, and TypeScript narrows a union to the members that have it. It's useful for unions without a shared discriminant. If you control the types, a discriminant like kind is usually clearer.

**When do you use instanceof for narrowing, and when doesn't it work?**

- Before: instanceof checks whether an object was made by a class, so it narrows to that class: if (error instanceof Error) gives you error.message, and if (value instanceof Date) gives you date methods. It works for classes and built-in constructors because they exist at runtime. It doesn't work for interfaces or type aliases, which are erased. For those, check a discriminant property, use in, or write a type predicate.
- After: instanceof checks whether an object was made by a class, so if (error instanceof Error) gives you error.message. It works for classes because they exist at runtime. It doesn't work for interfaces or type aliases, which are erased: use a discriminant property or in instead.

**What is a type predicate (a user-defined type guard)?**

- Before: A function whose return type is param is Type, which tells TypeScript that the argument has that type whenever the function returns true: function isUser(value: unknown): value is User { return typeof value === "object" && value !== null && "id" in value && "email" in value; }. Then if (isUser(data)) narrows data to User. TypeScript trusts the body completely, so if the check is incomplete, the predicate lies and the narrowing is wrong. Keep predicates simple, or generate the check with a library like Zod.
- After: A function whose return type is value is User tells TypeScript the argument is a User whenever it returns true: function isUser(value: unknown): value is User {...}. Then if (isUser(data)) narrows data. TypeScript trusts the body, so an incomplete check makes the narrowing wrong.

**How do you remove undefined or null values from an array in a type-safe way?**

- Before: Since TypeScript 5.5, a simple filter infers a type predicate for you: const names = [ "a", undefined, "b" ].filter(n => n !== undefined) is typed string[]. In older versions, and for less obvious checks, write the predicate yourself: .filter((n): n is string => n !== undefined). filter(Boolean) removes the falsy values at runtime, but TypeScript still types the result as (string | undefined)[]. It also drops 0 and "", which may not be what you want.
- After: In TypeScript 5.5 and later, .filter(n => n !== undefined) on a (string | undefined)[] infers string[]. In older versions, write the predicate yourself: .filter((n): n is string => n !== undefined). filter(Boolean) doesn't narrow the type and also drops 0 and "".

**What is an assertion function?**

- Before: A function that throws if a condition is false, declared so TypeScript narrows after the call instead of in an if block: function assertDefined<T>(value: T, message: string): asserts value is NonNullable<T> { if (value == null) throw new Error(message); }. After assertDefined(user, "no user"), user is no longer possibly undefined. A plain asserts condition form also exists, as in function assert(condition: unknown): asserts condition. Assertion functions must be declared with an explicit type annotation.
- After: An assertion function throws if a condition is false, and is declared so TypeScript narrows after the call: function assertDefined<T>(value: T): asserts value is NonNullable<T>. After assertDefined(user), user is no longer possibly undefined.

**What does the non-null assertion operator ! do, and when is it risky?**

- Before: Writing value! tells TypeScript to treat a value as not null or undefined, for example document.getElementById("root")! or user!.name. It adds no runtime check. If you're wrong, you get the same "cannot read properties of null" crash that strictNullChecks was supposed to prevent. It's reasonable when the value is guaranteed by something TypeScript can't see, like the root element in main.tsx. Everywhere else, prefer a real check, optional chaining, a default with ??, or an assertion function that throws a clear error.
- After: value! tells TypeScript to treat a value as not null or undefined, like document.getElementById("root")!. It adds no runtime check, so if you're wrong you get the crash strictNullChecks was meant to prevent. Prefer a real check or optional chaining.

**Why is narrowing sometimes lost inside callbacks?**

- Before: Narrowing is about a point in the code, and a callback runs later. If you narrow a let variable or an object property and then use it inside a callback, the value could have changed by the time the callback runs, so TypeScript may go back to the wider type. TypeScript 5.4 improved this for let variables and parameters that aren't reassigned after the check, but object properties are still affected. The simple fix is to copy the narrowed value into a const before the callback: const id = user.id;.
- After: Narrowing applies at a point in the code, but a callback runs later, when the value could have changed, so TypeScript may go back to the wider type. The simple fix is to copy the narrowed value into a const before the callback.

**How should you handle the error in a catch block in TypeScript?**

- Before: With strict on, the caught error is typed unknown, because JavaScript lets you throw anything: strings, objects or undefined, not just Error instances. Narrow it before use: catch (error) { const message = error instanceof Error ? error.message : String(error); }. Don't annotate it with a specific type; TypeScript only allows any or unknown in a catch clause. For library errors, like an HTTP client's error type, use the library's own type guard or instanceof check to get at fields like the response status.
- After: With strict on, the caught error is typed unknown, because JavaScript lets you throw anything. Narrow it before use: catch (error) { const message = error instanceof Error ? error.message : String(error); }.

## Data from Outside: APIs, JSON and Validation (09-data-from-outside-apis-json-and-validation.md)

**Why can't TypeScript protect you from bad data coming from an API?**

- Before: Types only exist while compiling, and the API response only exists at runtime. TypeScript has no idea what a server will send, so res.json() returns Promise<any>, and whatever type you give the result is just your claim. If the backend renames a field, returns null, or sends an error object instead of data, your code compiles fine and breaks at runtime, often far from where the data came in. The same is true for form input, localStorage, URL params, environment variables, files and request bodies on the server.
- After: Types only exist while compiling, but API data only exists at runtime. res.json() returns any, so whatever type you give it is just your claim. If the backend renames a field, your code still compiles and breaks at runtime. The same goes for forms, localStorage and request bodies.

**What's wrong with writing const user = (await res.json()) as User?**

- Before: It's a cast, not a check. It tells TypeScript to treat any data as a User without looking at it, so a missing field, a wrong type or an error response passes straight through as if it were valid. For a small app calling your own API, it's a common and pragmatic shortcut, but you should know it's unchecked. Safer is to treat the result as unknown and validate it at that boundary, so that everything after the check really has the type it claims.
- After: It's a cast, not a check. It tells TypeScript to treat the data as a User without looking at it, so a missing field or an error response passes as valid. Safer is to treat the result as unknown and validate it where it enters your code.

**How do you validate external data at runtime in a TypeScript app?**

- Before: Check the data at the boundary where it enters your code, the trust boundary, and only trust your types after that. The common way is a schema validation library such as Zod, Valibot or ArkType: you describe the expected shape once, parse the incoming data, and get either typed data or a clear error. For simple cases, a hand-written type predicate works too. Validate API responses on the client, request bodies and query strings on the server, and env vars at startup.
- After: Check the data at the boundary where it enters your code, and trust your types only after that. A schema library like Zod lets you describe the expected shape once, parse the data, and get either typed data or a clear error.

**How does Zod work with TypeScript?**

- Before: You define a schema as a runtime value: const UserSchema = z.object({ id: z.number(), email: z.string(), role: z.enum(["admin", "user"]) }). Then type User = z.infer<typeof UserSchema> derives the TypeScript type from it, so the type and the validation can never drift apart. UserSchema.parse(data) checks the data and returns it typed as User. The same schema can validate a form on the client and the request body on the server.
- After: You define a schema as a runtime value: const UserSchema = z.object({ id: z.number(), email: z.string() }). Then type User = z.infer<typeof UserSchema> derives the TypeScript type from it, so the two can't drift apart. UserSchema.parse(data) checks the data and returns it typed.

**What's the difference between parse and safeParse in Zod?**

- Before: parse returns the typed data if it's valid and throws a ZodError if it isn't, which suits places where invalid data is a real failure, like an API response you depend on. safeParse never throws. It returns a result object, { success: true, data } or { success: false, error }, and checking result.success narrows it, so TypeScript only lets you use data on success. safeParse suits user input, like a request body or a form, where you want to send back the validation errors in a 400 response or show them next to the fields.
- After: parse returns the typed data or throws a ZodError. safeParse never throws: it returns { success: true, data } or { success: false, error }. Use safeParse for user input, like a request body, where you want to send back the validation errors.

**How would you type a reusable fetch helper?**

- Before: A generic async function getJson<T>(url: string): Promise<T> is common, but the T is still only a cast inside, because nothing checks the response. A safer version takes a schema and validates it: async function getJson<T>(url: string, schema: z.ZodType<T>): Promise<T> { const res = await fetch(url); if (!res.ok) throw new Error(`Request failed: ${res.status}`); return schema.parse(await res.json()); }. Callers get correctly inferred types from the schema they pass, and bad responses fail at the boundary with a clear error.
- After: A generic getJson<T>(url): Promise<T> is common, but T is only a cast, because nothing checks the response. A safer version takes a Zod schema and ends with return schema.parse(await res.json()), so callers get inferred types and bad responses fail with a clear error.

**Why is process.env.SOMETHING typed string | undefined, and how should you handle it?**

- Before: Any environment variable might not be set, so Node's types return string | undefined, and every value is a string, even PORT=3000. Rather than checking at every use, validate them once at startup: parse process.env with a schema (z.string() for secrets, z.coerce.number() for the port), and export a typed config object. If something required is missing, the app fails immediately with a clear message instead of crashing later in a request. In Vite, client env vars come from import.meta.env and must start with VITE_.
- After: Any environment variable might not be set, so Node types it string | undefined, and every value is a string, even PORT=3000. Validate them once at startup, for example with a schema, and export a typed config object, so a missing variable fails immediately.

**What does JSON.parse return, and how should you handle it?**

- Before: JSON.parse returns any, so whatever you assign it to looks typed but isn't checked. Treat the result as unknown and validate it: const data: unknown = JSON.parse(text), then use a schema or a type predicate. This matters for values read back from localStorage, because they may come from an older version of your app with a different shape, or may have been edited by hand. Also wrap JSON.parse in try/catch, because invalid JSON throws a SyntaxError.
- After: JSON.parse returns any, so whatever you assign it to looks typed but isn't checked. Treat the result as unknown and validate it with a schema or type predicate. Also wrap it in try/catch, because invalid JSON throws.

**How should you type URL params and query strings?**

- Before: As strings, because that's all they ever are. Express's req.params.id and req.query values are strings (or arrays of strings, for repeated query keys), and React Router's useParams gives string | undefined. Convert and validate before use: const id = Number(req.params.id); if (!Number.isInteger(id)) return res.status(400)..., or use a schema with z.coerce.number().int().positive(). Typing an id param as a number without converting it is a lie the compiler can't catch.
- After: As strings, because that's all they are: req.params.id in Express is a string, and React Router's useParams gives string | undefined. Convert and validate before use, like Number(req.params.id) and a check that it's an integer. Typing an id param as a number is a lie the compiler can't catch.

**Why do dates cause problems when typing API responses?**

- Before: JSON has no date type, so a Date on the server is sent as an ISO string like "2026-12-12T10:00:00.000Z". If the client's type says createdAt: Date, TypeScript lets you call createdAt.getTime(), but at runtime it's a string and that crashes. Type the field as it actually arrives, createdAt: string, and convert it with new Date(...) where needed, or have your validation schema turn it into a Date, for example z.coerce.date(). The same applies to other values that don't survive JSON, like undefined fields and Maps.
- After: JSON has no date type, so a Date on the server arrives as an ISO string. If your type says createdAt: Date, calling getTime() compiles but crashes at runtime. Type it as string and convert with new Date(...), or let a schema like z.coerce.date() do it.

**How do you share types between a React frontend and an Express backend?**

- Before: The goal is one definition of each request and response shape. In a monorepo, put the types, or better the Zod schemas, in a shared folder or package that both apps import, so a change to the API shape breaks the client build instead of production. Alternatives are generating client types from an OpenAPI spec, or a typed RPC tool like tRPC. Shared types should describe what goes over the wire, after JSON, such as dates as strings and no password hashes, not the server's internal database rows.
- After: Put the types, or better the Zod schemas, in a shared folder or package that both apps import, so changing the API shape breaks the client build instead of production. Shared types should describe what goes over the wire, like dates as strings, not internal database rows.

## Generics (10-generics.md)

**What are generics?**

- Before: Generics are type parameters: placeholders for a type that's filled in when the function or type is used. They let one piece of code work with many types while keeping track of how they relate. function first<T>(items: T[]): T | undefined { return items[0]; } returns a string when given a string[] and a User when given a User[]. You already use them constantly: Array<T>, Promise<T>, Map<K, V> and useState<T> are all generic.
- After: Generics are type parameters: placeholders for a type that's filled in when the function is used. function first<T>(items: T[]): T | undefined returns a string for a string[] and a User for a User[]. You already use them: Array<T>, Promise<T> and useState<T>.

**Why use a generic instead of any?**

- Before: Both accept any type, but any throws the information away, while a generic keeps it. function first(items: any[]): any means that first(users).nmae compiles and crashes at runtime. With function first<T>(items: T[]): T | undefined, TypeScript knows the result is a User, so you get autocomplete and the typo is caught. Generics let TypeScript connect the input type to the output type. Use any when you give up on checking; use a generic when the type varies but should be tracked.
- After: Both accept any type, but any throws the information away, while a generic keeps it. With function first<T>(items: T[]): T | undefined, TypeScript knows the result is a User, so you get autocomplete and typos are caught. With any, first(users).nmae compiles and crashes.

**Do you have to pass type arguments to generics explicitly?**

- Before: Usually not. TypeScript infers them from the arguments: first(["a", "b"]) sets T to string. You pass them explicitly when there's nothing to infer from, or when inference would be too narrow, for example useState<User | null>(null), where null alone would make the state type null forever; new Map<string, number>() for an empty map; or a function whose type parameter only appears in its return type. If you find yourself writing explicit type arguments everywhere, the generic may be badly designed.
- After: Usually not: TypeScript infers them, so first(["a", "b"]) sets T to string. You pass them when there's nothing to infer from, like new Map<string, number>(), or when inference is too narrow, like useState<User | null>(null).

**What is a generic constraint?**

- Before: A constraint limits what a type parameter can be, using extends, so you can use its properties inside: function findById<T extends { id: string }>(items: T[], id: string): T | undefined { return items.find(item => item.id === id); }. Inside, TypeScript knows every T has an id. Passing an array of objects without one is a compile error. Without the constraint, item.id would be an error, because T could be anything, even a number.
- After: A constraint limits what a type parameter can be, using extends, so you can use its properties: function findById<T extends { id: string }>(items: T[], id: string). Inside, TypeScript knows every T has an id. Without the constraint, item.id would be an error.

**How do you write a function that safely reads an object's property by key?**

- Before: Use two type parameters, with the key constrained to the object's keys: function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] { return obj[key]; }. getProperty(user, "email") returns a string, getProperty(user, "age") returns a number, and getProperty(user, "emial") is a compile error. keyof T is the union of T's keys, and T[K] is the type of that property, so the return type follows whichever key you pass.
- After: Use two type parameters, with the key limited to the object's keys: function getProperty<T, K extends keyof T>(obj: T, key: K): T[K]. The return type follows whichever key you pass, and a typo in the key is a compile error.

**What do keyof and typeof do in a type position?**

- Before: keyof Type gives the union of a type's property names: keyof User might be "id" | "name" | "email". typeof value, used where a type is expected, gives the type of a runtime value: type Config = typeof config. Combined, keyof typeof obj gives the keys of an actual object, which is handy for lookup tables: function getColor(status: keyof typeof STATUS_COLORS). Don't confuse this typeof with JavaScript's runtime typeof, which returns a string like "object".
- After: keyof Type gives the union of a type's property names, like "id" | "name". typeof value, used where a type is expected, gives the type of a runtime value. Together, keyof typeof obj gives the keys of an actual object. Don't confuse it with JavaScript's runtime typeof.

**How do you write a generic type or interface?**

- Before: Add type parameters after the name and use them inside: type ApiResponse<T> = { data: T; error: string | null }; interface Paginated<T> { items: T[]; page: number; total: number }. Then fill them in where used: ApiResponse<User>, Paginated<Order>. That lets one definition describe a whole family of related shapes, like the same response envelope around different data, instead of copying a UserResponse, OrderResponse and ProductResponse type by hand.
- After: Add type parameters after the name and use them inside: type ApiResponse<T> = { data: T; error: string | null }. Then fill them in where used: ApiResponse<User>. One definition covers a whole family of shapes instead of copying a type for each.

**What are default type parameters?**

- Before: A type parameter can have a default that's used when no argument is given: type ApiResponse<T = unknown> = { data: T }. Then plain ApiResponse means ApiResponse<unknown>. Defaults are common in library types: React's event types, like ChangeEvent, default their element type to a plain Element when you don't pass one. They can be combined with constraints: <T extends object = Record<string, unknown>>.
- After: A type parameter can have a default used when no argument is given: type ApiResponse<T = unknown> = { data: T }. Then plain ApiResponse means ApiResponse<unknown>. You'll mostly see this in library types.

**When should you not use a generic?**

- Before: When the type parameter doesn't connect anything. A generic is useful when it links two places, such as the input to the output, or two parameters to each other. function logValue<T>(value: T): void uses T only once, so it adds nothing over value: unknown. Also avoid generics that callers always have to fill in by hand, or that are so clever the types are harder to read than the code. Start with concrete types and make a function generic when you actually need it for a second type.
- After: When the type parameter doesn't connect anything. A generic is useful when it links two places, like input to output. function logValue<T>(value: T) uses T only once, so it adds nothing over unknown. Don't make it generic until you need it for a second type.

**What is a mapped type?**

- Before: A mapped type builds a new object type by going over the keys of another: type Optional<T> = { [K in keyof T]?: T[K] } makes every property optional. You can also add or remove readonly and ? modifiers, or change the value types: type Flags<T> = { [K in keyof T]: boolean }. Built-in utility types like Partial, Readonly, Pick and Record are mapped types. At junior level, being able to read one and explain what it produces is usually enough.
- After: A mapped type builds a new object type by going over the keys of another: type Optional<T> = { [K in keyof T]?: T[K] } makes every property optional. Partial, Readonly and Pick are built this way. At junior level, being able to read one is enough.

**What is a conditional type?**

- Before: A conditional type picks one type or another depending on a condition, like a ternary for types: type IsString<T> = T extends string ? true : false. Combined with the infer keyword, it can pull a type out of another: type ElementOf<T> = T extends (infer U)[] ? U : never. Built-in helpers like NonNullable, ReturnType and Awaited are written this way. You'll mostly read these in library types rather than write them in application code.
- After: A conditional type picks one type or another depending on a condition, like a ternary for types: type IsString<T> = T extends string ? true : false. Built-in helpers like NonNullable and ReturnType use them. You'll mostly read these, not write them.

## Utility Types (11-utility-types.md)

**What are utility types?**

- Before: Utility types are generic types built into TypeScript that transform one type into another, so you can derive related types instead of copying and maintaining them by hand. Partial<User> makes every field optional, Pick<User, "id" | "name"> keeps two fields, and ReturnType<typeof fn> takes a function's return type. When User changes, everything derived from it updates automatically. Record<K, V> and Readonly<T> are utility types too.
- After: Utility types are generic types built into TypeScript that turn one type into another, so you derive related types instead of copying them. Partial<User> makes every field optional, Pick<User, "id" | "name"> keeps two fields. When User changes, the derived types update too.

**What do Partial and Required do?**

- Before: Partial<T> makes every property of T optional, so Partial<User> accepts {}, { name: "Ana" } or a full user. It's the usual type for update payloads like a PATCH body, for settings objects merged with defaults, and for form state that's filled in gradually. Required<T> does the opposite and removes every ?. Both are shallow: nested objects keep their own optional or required properties.
- After: Partial<T> makes every property optional, so Partial<User> accepts {} or a few fields. It's the usual type for update payloads like a PATCH body. Required<T> does the opposite and removes every ?. Both are shallow.

**What do Pick and Omit do?**

- Before: Pick<T, Keys> builds a type with only the listed properties: Pick<User, "id" | "name">. Omit<T, Keys> builds a type with everything except them: Omit<User, "passwordHash">. Pick works best for small, focused types, like the fields a card component displays. Omit works best for "the same thing minus a few fields", like a public user without its password hash. One gotcha: Omit doesn't check that the keys exist, so a typo like Omit<User, "pasword"> silently removes nothing.
- After: Pick<T, Keys> keeps only the listed properties, and Omit<T, Keys> keeps everything except them: Omit<User, "passwordHash"> is a public user. Gotcha: Omit doesn't check that the keys exist, so a typo silently removes nothing.

**How would you type the create and update payloads for a resource from one User type?**

- Before: Derive them so they stay in sync: type NewUser = Omit<User, "id" | "createdAt"> for creation, because the database generates those, and type UserUpdate = Partial<NewUser> for a PATCH, where any subset of fields can change. For a public response, type PublicUser = Omit<User, "passwordHash">. Then adding a field to User adds it everywhere it should appear. In a project with Zod, you'd do the same thing with schemas: UserSchema.omit({...}) and .partial().
- After: Derive them from User so they stay in sync: type NewUser = Omit<User, "id" | "createdAt"> for creation, since the database generates those, and type UserUpdate = Partial<NewUser> for a PATCH. Adding a field to User then updates both.

**What do Exclude and Extract do?**

- Before: They work on union types, not object properties. Exclude<Union, Members> removes members: Exclude<"admin" | "editor" | "viewer", "admin"> is "editor" | "viewer". Extract<Union, Members> keeps only matching members: Extract<Event, { type: "click" }> picks the click event out of a discriminated union. They're how you build a narrower set of options from an existing one, for example the roles a non-admin is allowed to assign.
- After: They work on union types, not object properties. Exclude<"admin" | "editor" | "viewer", "admin"> removes members, giving "editor" | "viewer". Extract keeps only the matching members. Use them to build a narrower set of options.

**What's the difference between Omit and Exclude?**

- Before: Omit works on an object type and removes properties: Omit<User, "password"> is User without its password field. Exclude works on a union and removes members: Exclude<Status, "deleted"> is every status except "deleted". So you Omit keys from an object and Exclude options from a union. Mixing them up gives confusing results: Exclude<User, "password"> just returns User unchanged, because User isn't a union containing "password".
- After: Omit works on an object type and removes properties: Omit<User, "password">. Exclude works on a union and removes members: Exclude<Status, "deleted">. Mixing them up gives odd results: Exclude<User, "password"> just returns User unchanged.

**What does NonNullable do?**

- Before: NonNullable<T> removes null and undefined from a type: NonNullable<string | null | undefined> is string. It's useful when a type comes from elsewhere, like an optional prop or a library return value, and you need the version that's definitely present, for example to type the result of a check or an assertion function: function assertDefined<T>(value: T): asserts value is NonNullable<T>.
- After: NonNullable<T> removes null and undefined from a type: NonNullable<string | null | undefined> is string. It's useful when a type comes from elsewhere, like an optional prop, and you need the version that's definitely present.

**What do ReturnType and Parameters do?**

- Before: They extract types from a function type, which you usually get with typeof. ReturnType<typeof createStore> is whatever createStore returns, and Parameters<typeof sendEmail> is a tuple of its parameter types, so Parameters<typeof sendEmail>[0] is the first one. They're useful when a library exports a function but not the types of its inputs and outputs, or when you want a type to follow your own function without writing it twice. A common one is ReturnType<typeof setTimeout>, which is the timer id type in both Node and the browser.
- After: They extract types from a function type, which you get with typeof. ReturnType<typeof createStore> is whatever createStore returns, and Parameters<typeof sendEmail> is a tuple of its parameter types. They're useful when a library doesn't export those types.

**How do you combine utility types for more specific shapes?**

- Before: Nest and intersect them. Partial<Pick<User, "name" | "email">> means name and email, both optional. "id required, everything else optional" is Pick<User, "id"> & Partial<Omit<User, "id">>. A read-only list item could be Readonly<Pick<Product, "id" | "title" | "price">>. If a combination gets hard to read, give it a name with a type alias, so the intent is clear where it's used.
- After: Nest and intersect them. Partial<Pick<User, "name" | "email">> means name and email, both optional. "id required, everything else optional" is Pick<User, "id"> & Partial<Omit<User, "id">>. If it gets hard to read, name it with a type alias.

## TypeScript in React: Props, State and Hooks (12-typescript-in-react-props-state-and-hooks.md)

**How do you type a React component's props?**

- Before: Define a type for the props object and annotate the destructured parameter: type UserCardProps = { name: string; email: string; isAdmin?: boolean }; function UserCard({ name, email, isAdmin = false }: UserCardProps) { ... }. The component's return type is inferred, so you don't need to write one. Using <UserCard name="Ana" /> without email, or with a misspelled prop, is then a compile error, and editors autocomplete the props. Export the props type if other components need it.
- After: Define a type for the props object and annotate the destructured parameter: type UserCardProps = { name: string; isAdmin?: boolean }; function UserCard({ name, isAdmin = false }: UserCardProps). Missing or misspelled props then become compile errors, and the editor autocompletes them.

**How do you type the children prop, and what's the difference between ReactNode and JSX.Element?**

- Before: Type children as React.ReactNode: type CardProps = { title: string; children: React.ReactNode }. ReactNode covers everything React can render: elements, strings, numbers, arrays, null, undefined and booleans. JSX.Element, or React.ReactElement, is only a single JSX element, so children typed that way would reject plain text like <Card>Hello</Card>. Use ReactNode for children and other renderable props. PropsWithChildren<Props> is a helper that adds children?: ReactNode to a props type.
- After: Type children as React.ReactNode, which covers everything React can render: elements, strings, numbers, arrays and null. JSX.Element is only a single element, so children typed that way would reject plain text like <Card>Hello</Card>.

**Should you use React.FC to type components?**

- Before: You can, but you don't have to, and many teams don't. const Card: React.FC<CardProps> = ({ title }) => ... types the props and the return value. Since React 18's types, FC no longer adds children automatically, which removed its main old problem. People still prefer plain functions with typed props because they're simpler, work the same with function declarations, and allow generic components, which FC can't express. Either way, the props type is what matters, so follow the codebase's convention.
- After: You can, but you don't have to, and many teams don't. React.FC<CardProps> types the props and return value, but plain functions with typed props are simpler and work with generic components. The props type is what matters, so follow the codebase's convention.

**How do optional props and default values work together in TypeScript?**

- Before: Mark the prop optional in the type and give it a default in the destructuring: type ButtonProps = { size?: "sm" | "md" | "lg" }; function Button({ size = "md" }: ButtonProps). Callers can leave size out, and inside the component it's typed "sm" | "md" | "lg", without undefined, because the default fills the gap. This replaces defaultProps, which React 19 removed for function components. Without a default, an optional prop is possibly undefined inside the component and must be checked.
- After: Mark the prop optional in the type and give it a default when destructuring: function Button({ size = "md" }: ButtonProps). Callers can leave size out, and inside the component it's never undefined. Without a default, an optional prop must be checked.

**How do you type a callback prop, like onSelect or onDelete?**

- Before: Give it a function type in the props: type TodoItemProps = { todo: Todo; onToggle: (id: string) => void; onDelete?: (id: string) => void }. The child calls onToggle(todo.id), and the parent passes any function that matches. Its parameters are typed through context, so you don't have to annotate them in <TodoItem onToggle={id => toggle(id)} />. Name them onSomething, and use void as the return type unless the parent needs to return a value.
- After: Give it a function type in the props: onToggle: (id: string) => void. The child calls onToggle(todo.id), and the parent passes any function that matches, with parameters typed through context. Use void as the return type unless the parent needs a value.

**How do you type useState, and when do you need to pass the type explicitly?**

- Before: Usually you don't: useState(0) is a number and useState("") is a string. Pass a type when the initial value doesn't describe every value the state will hold. If the state starts as null, as in useState<User | null>(null), plain null would make the state null forever. An empty array, as in useState<Todo[]>([]), would otherwise be never[]. A union, as in useState<"idle" | "loading" | "error">("idle"), would otherwise widen to string. With User | null, TypeScript then makes you check for null before reading user.name.
- After: Usually you don't: useState(0) is inferred as a number. Pass a type when the initial value doesn't describe every value the state will hold: useState<User | null>(null), because plain null would make it null forever, or useState<Todo[]>([]), because [] would be never[].

**How do you type useRef for a DOM element and for a value you want to keep between renders?**

- Before: For a DOM element, pass the element type and null: const inputRef = useRef<HTMLInputElement>(null), then <input ref={inputRef} />. ref.current is HTMLInputElement | null, so check it, or use inputRef.current?.focus(). For a mutable value that isn't rendered, like a timer id, give a type that includes the empty state: const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined). In React 19's types, useRef always needs an argument, and refs are plain RefObject with null included.
- After: For a DOM element, pass the element type and null: useRef<HTMLInputElement>(null), then <input ref={inputRef} />. ref.current is HTMLInputElement | null, so check it or use inputRef.current?.focus(). For a mutable value like a timer id, include the empty state in the type.

**How do you type useReducer?**

- Before: Type the state and the actions, with actions as a discriminated union: type State = { count: number }; type Action = { type: "increment" } | { type: "add"; amount: number } | { type: "reset" }. Then function reducer(state: State, action: Action): State { switch (action.type) { case "add": return { count: state.count + action.amount }; ... } }. In each case, the action is narrowed, so action.amount only exists where it should. useReducer(reducer, { count: 0 }) infers everything from there, and dispatch({ type: "add" }) without an amount is a compile error.
- After: Type the actions as a discriminated union: type Action = { type: "increment" } | { type: "add"; amount: number }. In the reducer's switch on action.type, each case is narrowed, so action.amount only exists where it should, and dispatch({ type: "add" }) without an amount is a compile error.

**How do you type a Context so components don't need null checks everywhere?**

- Before: Create the context with a null default, then wrap it in a custom hook that checks once: const AuthContext = createContext<AuthContextValue | null>(null); export function useAuth() { const ctx = useContext(AuthContext); if (!ctx) throw new Error("useAuth must be used inside AuthProvider"); return ctx; }. Components call useAuth() and get AuthContextValue with no null in it, and using the hook outside the provider fails loudly with a clear message instead of silently returning a fake default.
- After: Create the context with a null default, then wrap it in a custom hook that checks once: const ctx = useContext(AuthContext); if (!ctx) throw new Error("useAuth must be used inside AuthProvider"); return ctx; Components then get the value with no null, and misuse fails loudly.

**How do you type a custom hook that returns a tuple, like [value, toggle]?**

- Before: Returning an array literal gives a mixed array type, (boolean | (() => void))[], so destructuring gives each item that whole union. Return it with as const, return [on, toggle] as const, or annotate the return type: function useToggle(initial = false): [boolean, () => void]. Then const [isOpen, toggleOpen] = useToggle() types each item precisely. If a hook returns more than two or three values, return an object instead, so callers can pick by name and the order doesn't matter.
- After: Returning an array literal gives a mixed array type, so each destructured item gets the whole union. Fix it with return [on, toggle] as const, or annotate the return type: [boolean, () => void]. If a hook returns more than two or three values, return an object instead.

**How do you type a state setter passed down as a prop?**

- Before: Its type is React.Dispatch<React.SetStateAction<T>>, which accepts either a value or an updater function, for example setFilter: React.Dispatch<React.SetStateAction<string>>. It works, but passing a narrower callback is often better: onFilterChange: (value: string) => void. That keeps the child independent of how the parent stores its state, and makes the child easier to reuse and test, because the parent could later switch to useReducer or a URL param without the child changing.
- After: Its type is React.Dispatch<React.SetStateAction<string>>, which accepts a value or an updater function. It works, but passing a narrower callback like onFilterChange: (value: string) => void is often better, because the child doesn't depend on how the parent stores its state.

**How do you type a ref prop on your own component in React 19?**

- Before: In React 19, ref is an ordinary prop on function components, so forwardRef isn't needed. Add it to the props type: type TextInputProps = { label: string; ref?: React.Ref<HTMLInputElement> }; function TextInput({ label, ref }: TextInputProps) { return <input ref={ref} aria-label={label} />; }. If the component wraps a native input and accepts all its props, ComponentProps<"input"> already includes ref, so it's passed through with the rest.
- After: In React 19, ref is an ordinary prop on function components, so forwardRef isn't needed. Add it to the props type: ref?: React.Ref<HTMLInputElement>, then destructure it and pass it to the element.

## TypeScript in React: Events and Reusable Components (13-typescript-in-react-events-and-reusable-components.md)

**How do you type an onChange handler for an input?**

- Before: If you write it inline, onChange={e => setName(e.target.value)}, e is typed for you through context. When you define the handler separately, annotate the event: function handleChange(e: React.ChangeEvent<HTMLInputElement>) { setName(e.target.value); }. Use HTMLSelectElement for a select and HTMLTextAreaElement for a textarea. For a checkbox, read e.target.checked, which is a boolean. You can type the whole function instead: const handleChange: React.ChangeEventHandler<HTMLInputElement> = e => ....
- After: If you write it inline, onChange={e => setName(e.target.value)}, e is typed for you. For a separate handler, annotate the event: function handleChange(e: React.ChangeEvent<HTMLInputElement>). Use HTMLSelectElement for a select and HTMLTextAreaElement for a textarea.

**How do you type a form submit handler?**

- Before: Recent versions of @types/react have React.SubmitEvent: function handleSubmit(e: React.SubmitEvent<HTMLFormElement>) { e.preventDefault(); ... }, used with <form onSubmit={handleSubmit}>. Older code and most tutorials use React.FormEvent<HTMLFormElement>, which still works but is now marked deprecated in favor of SubmitEvent, ChangeEvent or InputEvent, depending on the event. Either way, the element type is the form, and e.currentTarget gives you the form element, for example to build new FormData(e.currentTarget).
- After: Annotate the event as React.FormEvent<HTMLFormElement>: function handleSubmit(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); ... }. Newer @types/react mark it deprecated in favor of React.SubmitEvent, used the same way. e.currentTarget is the form element.

**How do you type click and keyboard events in React?**

- Before: Use the matching event type with the element it's attached to: React.MouseEvent<HTMLButtonElement> for onClick on a button, and React.KeyboardEvent<HTMLInputElement> for onKeyDown on an input, where e.key gives "Enter", "Escape" and so on. For props that are event handlers, the XEventHandler types are shorter: onClick?: React.MouseEventHandler<HTMLButtonElement>. If the parent doesn't need the event at all, a simpler prop like onClose: () => void keeps the component easier to use.
- After: Use the matching event type with the element it's attached to: React.MouseEvent<HTMLButtonElement> for onClick on a button, and React.KeyboardEvent<HTMLInputElement> for onKeyDown on an input, where e.key gives "Enter" and so on.

**What's the quickest way to find the right type for a React event?**

- Before: Write the handler inline first, onChange={e => ...}, and hover over e in your editor. TypeScript shows the exact type, like React.ChangeEvent<HTMLInputElement>, which you can copy into a separate handler. Or hover over the prop itself, like onKeyDown, to see the handler type it expects. The naming follows a pattern: the event's name (Change, Mouse, Keyboard, Focus, Submit) plus Event, with the element type in angle brackets.
- After: Write the handler inline first, onChange={e => ...}, and hover over e in your editor. TypeScript shows the exact type, like React.ChangeEvent<HTMLInputElement>, which you can copy into a separate handler.

**What's the difference between e.target and e.currentTarget in typed React events?**

- Before: e.currentTarget is the element the handler is attached to, so TypeScript types it precisely, for example HTMLButtonElement. e.target is whatever element the event started on, which might be a child, like an icon inside the button, so for most events it's typed only as EventTarget, and e.target.value is an error. Change events are an exception, where React's types give target the input's type. When you need the element the handler is on, use currentTarget.
- After: e.currentTarget is the element the handler is attached to, so it's typed precisely, like HTMLButtonElement. e.target is whatever element the event started on, maybe a child icon, so it's typed only as EventTarget. When you need the element the handler is on, use currentTarget.

**How do you type a component that wraps a native element and accepts all its props?**

- Before: Start from the element's own props with ComponentProps and add yours: type ButtonProps = React.ComponentProps<"button"> & { variant?: "primary" | "secondary" }; function Button({ variant = "primary", className, ...rest }: ButtonProps) { return <button className={`btn btn-${variant} ${className ?? ""}`} {...rest} />; }. Callers can pass onClick, disabled, type, aria attributes and ref without you listing them. If one of your props conflicts with a native one, remove it first with Omit<React.ComponentProps<"input">, "size">.
- After: Start from the element's own props with ComponentProps and add yours: type ButtonProps = React.ComponentProps<"button"> & { variant?: "primary" | "secondary" }. Then spread the rest onto the button, so callers can pass onClick, disabled and aria attributes without you listing them.

**What is a generic component, and when would you write one?**

- Before: A generic component has a type parameter, so its props can depend on the type of data you give it. function List<T>({ items, renderItem, getKey }: { items: T[]; renderItem: (item: T) => React.ReactNode; getKey: (item: T) => string }) {...}. With <List items={users} renderItem={u => u.name} getKey={u => u.id} />, T is inferred as User, so u is typed with no annotations. Write one for reusable components that work with any item type, like lists, tables, selects and comboboxes.
- After: A generic component has a type parameter, so its props depend on the data you give it: function List<T>({ items, renderItem }: { items: T[]; renderItem: (item: T) => React.ReactNode }). With items={users}, T is inferred as User, so renderItem's parameter is typed automatically.

**How do you write a generic arrow-function component in a .tsx file?**

- Before: In a .tsx file, const List = <T>(props: ListProps<T>) => ... doesn't parse, because <T> looks like the start of a JSX tag. Add a trailing comma, <T,>(props: ListProps<T>) => ..., or a constraint, <T extends unknown>, so it's read as a type parameter. A function declaration, function List<T>(props: ListProps<T>), avoids the problem completely, which is one reason some teams write components as function declarations.
- After: In a .tsx file, const List = <T>(props) => ... doesn't parse, because <T> looks like a JSX tag. Add a trailing comma, <T,>, or use a function declaration, which avoids the problem.

**How do you type props where some props only make sense together?**

- Before: Use a discriminated union for the props: type ButtonProps = { as: "link"; href: string } | { as: "button"; onClick: () => void }. Passing href without as="link", or neither href nor onClick, is then a compile error. Inside the component, check props.as before using the other props. If you destructure everything right away in the parameter list, TypeScript can lose the link between the fields, so narrow on the props object first.
- After: Use a discriminated union for the props: type ButtonProps = { as: "link"; href: string } | { as: "button"; onClick: () => void }. Passing href without as="link" is then a compile error, and inside the component you check props.as before using the other props.

## TypeScript with Node and Express (14-typescript-with-node-and-express.md)

**How do you set up an Express API with TypeScript?**

- Before: Install typescript and the types as dev dependencies, npm i -D typescript @types/express @types/node, plus a runner like tsx for development. In tsconfig, set module and moduleResolution to NodeNext, an outDir like dist, and strict. In package.json, set "type": "module" for ES modules. In development, run tsx watch src/server.ts, which restarts on changes but doesn't type-check. Add a script that runs tsc --noEmit. For production, compile with tsc and run node dist/server.js.
- After: Install typescript, @types/express and @types/node as dev dependencies, plus tsx to run files in development. In tsconfig, turn on strict and set an outDir like dist. Add a tsc --noEmit script for type checking, and for production compile with tsc and run node dist/server.js.

**How do you type an Express route handler?**

- Before: If you pass the handler inline, app.get("/users/:id", (req, res) => {...}), req and res are typed for you from Express's types. In a separate controller file, annotate them: import type { Request, Response, NextFunction } from "express"; export async function getUser(req: Request, res: Response, next: NextFunction) {...}, or type the whole function as RequestHandler. Express's types give you req.params, req.query, req.body, res.status and res.json with autocomplete, but they don't know what the client actually sent.
- After: Inline handlers get req and res typed for you. In a separate controller file, import the types and annotate them: import type { Request, Response } from "express"; function getUser(req: Request, res: Response). The types give autocomplete but don't know what the client actually sent.

**How do you type req.params, req.body and the response body in Express?**

- Before: Request takes type parameters in this order: params, response body, request body, query. For example, Request<{ id: string }, UserResponse, UpdateUserBody>, with the matching Response<UserResponse>, makes res.json only accept a UserResponse. That helps you send the right shape. But req.body is just labeled, not checked: by default it's any, and a type parameter only claims what the client sent. Validate the body and query with a schema, and use the parsed result as the typed value.
- After: Request takes type parameters in order: params, response body, request body, query. Request<{ id: string }, UserResponse, UpdateUserBody> is typed, but req.body is only labeled, not checked. Validate the body with a schema and use the parsed result.

**How do you add a user property to Express's Request type after authentication middleware?**

- Before: Use declaration merging to extend Express's Request interface, for example in a types/express.d.ts file: declare global { namespace Express { interface Request { user?: AuthUser } } } export {};. The auth middleware then sets req.user = payload, and every handler sees req.user typed as AuthUser | undefined. Keeping it optional is honest, because routes without the middleware won't have it, so handlers check it or rely on a small helper that throws a 401 if it's missing.
- After: Use declaration merging to extend Express's Request interface in a .d.ts file: declare global { namespace Express { interface Request { user?: AuthUser } } }. Keeping it optional is honest, because routes without the auth middleware won't have it.

**How do you type Express error-handling middleware?**

- Before: It must take four parameters, which is how Express recognizes it: app.use((err: unknown, req: Request, res: Response, next: NextFunction) => {...}). You can type it as ErrorRequestHandler, but typing err as unknown and narrowing it is safer, because anything can be thrown. A common pattern is a custom class: class AppError extends Error { constructor(message: string, public statusCode: number) { super(message); } }, then err instanceof AppError ? res.status(err.statusCode) : res.status(500). Note that public statusCode is a parameter property, which plain type stripping won't run.
- After: It must take four parameters, which is how Express recognizes it: (err: unknown, req: Request, res: Response, next: NextFunction). Type err as unknown and narrow it, because anything can be thrown. A common pattern is a custom AppError class with a statusCode.

**How do you type the rows returned by node-postgres?**

- Before: pool.query accepts a row type: const { rows } = await pool.query<UserRow>("SELECT id, email, created_at FROM users WHERE id = $1", [id]); gives rows the type UserRow[]. Like a cast, nothing checks that the SQL actually returns those columns, so keep the row type next to the query and update both together. Remember pg's defaults: column names come back exactly as written in SQL, often snake_case; bigint and numeric come back as strings; and timestamps are Date objects. Many apps map rows to their own domain or response types.
- After: pool.query accepts a row type: pool.query<UserRow>("SELECT ...") gives rows the type UserRow[]. Like a cast, nothing checks the SQL really returns those columns. Also remember pg returns bigint and numeric columns as strings.

**Why do relative imports in a Node TypeScript project need a .js extension?**

- Before: With ES modules in Node, an import must give the real file name, because Node doesn't guess extensions the way bundlers do. tsc doesn't rewrite import paths by default, so in a .ts file you write import { db } from "./db.js", the name the file will have after compiling, and TypeScript knows to look at db.ts. With moduleResolution NodeNext, TypeScript enforces this. If you run .ts files directly with Node's type stripping, you write "./db.ts" instead, and the rewriteRelativeImportExtensions option converts it when you compile with tsc.
- After: Node's ES modules need the real file name in an import, because Node doesn't guess extensions. TypeScript doesn't rewrite import paths by default, so you write "./db.js" in the .ts file, the name the file will have after compiling, and TypeScript knows to look at db.ts.

## Common TypeScript Errors and Fixes (15-common-typescript-errors-and-fixes.md)

**What does "Object is possibly 'undefined'" (or "'x' is possibly 'null'") mean, and how do you fix it?**

- Before: The value's type includes undefined or null, for example from Array find, Map get, an optional prop, document.querySelector or state that starts as null, and you're using it as if it's always there. Fix it by handling the missing case: an if check or early return, optional chaining (user?.name), a default (value ?? "Guest"), or throwing a clear error if it really must exist. Avoid silencing it with !. The error is TypeScript pointing at a real possible crash.
- After: The value's type includes undefined or null, like the result of Array find or document.querySelector, and you're using it as if it's always there. Handle the missing case with an if check, optional chaining or a ?? default. Avoid silencing it with !, because it's a real possible crash.

**What does "Type 'string' is not assignable to type '"admin" | "user"'" usually mean?**

- Before: A value was widened to string, so TypeScript can no longer prove it's one of the allowed literals. It often happens with let variables, object properties (const opts = { role: "admin" } gives role: string) and values from outside like form input or API data. Fix it by annotating where the value is created (const opts: Options = ...), using as const or satisfies, or, for runtime input, validating it, for example with a type guard or z.enum(["admin", "user"]), instead of casting.
- After: A value was widened to string, so TypeScript can't prove it's one of the allowed literals. It happens with let variables and object properties like const opts = { role: "admin" }. Fix it by annotating where the value is created, or using as const.

**What does "Property 'x' does not exist on type 'Y'" mean?**

- Before: TypeScript can't find that property on the type you have. Common causes are a typo, a property missing from your type definition, and a union that hasn't been narrowed yet: on Circle | Square, radius only exists after you check the kind. Others are an object typed too loosely, like {} or object, and something added to window or globalThis that needs a declaration. Fix the cause, for example by narrowing or by updating the type, rather than casting to any.
- After: TypeScript can't find that property on the type you have. Common causes are a typo, a missing property in your type, or a union you haven't narrowed yet. Fix the cause by narrowing or updating the type, rather than casting to any.

**What does "Type 'X' is missing the following properties from type 'Y'" mean?**

- Before: You're passing or returning an object that doesn't have every required property of the expected type. That's common with mock data, tests, objects built step by step, and React components missing required props. The fix is usually to supply the missing fields. If they're truly optional, mark them with ? in the type. If a function only needs some of the fields, change the parameter type, with Pick or a smaller type, rather than casting the incomplete object.
- After: You're passing an object that doesn't have every required property of the expected type, common with mock data or missing React props. Supply the missing fields, mark them optional with ? if they truly are, or use a smaller type like Pick if the function needs only some.

**What does "Parameter 'x' implicitly has an 'any' type" mean?**

- Before: TypeScript can't work out a parameter's type, so it would fall back to any, and noImplicitAny turns that into an error. It happens with any function whose parameters aren't annotated, and with callbacks defined outside the place they're used, which loses contextual typing: const handle = (e) => {...}. Fix it by annotating the parameter, (e: React.ChangeEvent<HTMLInputElement>), by typing the whole function, or by moving the callback inline so it's typed through context.
- After: TypeScript can't work out a parameter's type, so it would fall back to any, and noImplicitAny makes that an error. It happens with unannotated parameters and callbacks defined outside where they're used. Annotate the parameter, or move the callback inline so context types it.

**What does "Element implicitly has an 'any' type because expression of type 'string' can't be used to index type" mean?**

- Before: You're reading obj[key] where key is a plain string, but the object type only has specific keys, so TypeScript can't know what you'll get. It often happens with lookup tables and Object.keys loops. Fix it by typing the key as one of the object's keys, key: keyof typeof labels, or by typing the object as a dictionary, Record<string, string>, if it really can have any key. When the key comes from outside, check that it's valid first, with a type guard like key in labels.
- After: You're reading obj[key] where key is a plain string, but the object only has specific keys. Fix it by typing the key as keyof typeof obj, or by typing the object as Record<string, string> if it really can have any key.

**What does "Argument of type 'string | undefined' is not assignable to parameter of type 'string'" mean?**

- Before: You're passing a value that might be undefined to something that requires a definite value. Typical sources are process.env.X, useParams(), optional props, find() results and Map get. Fix it at the source if you can: validate env vars once at startup, or check and return early, as in if (!id) return <NotFound />;. After the check, TypeScript narrows the value to string. A default with ?? also works when there's a sensible fallback.
- After: You're passing a value that might be undefined to something that needs a definite value, like process.env.X, useParams() or a find() result. Check it first, for example if (!id) return <NotFound />;, and TypeScript narrows it to string. A ?? default also works.

**What does "Could not find a declaration file for module 'x'" mean?**

- Before: The package is plain JavaScript and has no types, so TypeScript treats the import as any and, under strict, reports it. First check for community types and install them: npm i -D @types/x. Many packages now ship their own types, so updating the package may fix it too. If no types exist, add a declaration file, for example types/x.d.ts with declare module "x";, which makes it any, or write out the parts of the API you use for real checking.
- After: The package is plain JavaScript with no types. First try installing community types: npm i -D @types/x. If none exist, add a declaration file with declare module "x";, which types the whole module as any.

**What does "No overload matches this call" mean, and how do you read it?**

- Before: The function has several signatures, and your arguments fit none of them. TypeScript lists why each overload failed, and the last one is usually the most relevant. It often shows up with React props and event handlers, and with Array reduce: items.reduce((acc, item) => {...}, {}) fails because {} is inferred as the accumulator's type. Fix that by typing the initial value: items.reduce<Record<string, number>>((acc, item) => {...}, {}). Generally, check the types of your arguments one at a time.
- After: The function has several signatures and your arguments fit none of them. TypeScript lists why each failed, and the last is usually most relevant. A common case is reduce with {} as the start value: type it with items.reduce<Record<string, number>>(...).

**Why might the app build and run even though the editor shows type errors?**

- Before: Vite, esbuild, tsx and Node's type stripping only remove types; they don't check them. So the dev server and vite build can succeed with errors. Only tsc type-checks, which is why the build script should run tsc -b or tsc --noEmit, and CI should fail on type errors. The opposite also happens: errors in the terminal but not the editor, or the other way round, because the editor is using a different tsconfig or TypeScript version. Run "TypeScript: Restart TS Server" in VS Code, and check which tsconfig includes the file.
- After: Vite, esbuild and tsx only remove types, they don't check them, so the dev server and vite build can succeed with errors. Only tsc type-checks, so your build script and CI should run tsc --noEmit.

**What does "Cannot redeclare block-scoped variable" mean in a .ts file that seems fine?**

- Before: TypeScript treats a file with no import or export as a script, whose top-level variables share one global scope with other scripts. So two files that both declare const name, or one that declares a name the DOM types already have, like name or status, clash. Make the file a module by adding an import or export, even export {};. Real project files are almost always modules, so this usually shows up in small practice files.
- After: TypeScript treats a file with no import or export as a script, so its top-level variables share one global scope with other files. Two files that both declare const name clash. Make the file a module by adding an import or export, even export {};.

