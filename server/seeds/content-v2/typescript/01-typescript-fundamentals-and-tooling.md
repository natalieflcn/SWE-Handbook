# Set: TypeScript Fundamentals and Tooling
Description: What TypeScript is, what happens to types at runtime, how code gets checked and run, tsconfig and strict mode, declaration files, and the trade-offs of using it.

Q: What is TypeScript, and why do many teams prefer it over plain JavaScript?
A: TypeScript is JavaScript with static types added, and it compiles down to plain JavaScript. The type checker catches mistakes like passing a string where a number is expected before the code runs. It also gives better editor autocomplete and makes refactoring in large codebases safer. The cost is a build step and some extra code to write types.

Q: Is TypeScript a different language from JavaScript?
A: It's a superset of JavaScript: it adds type syntax on top, and any JavaScript is valid TypeScript, though the checker may report errors in it. The runtime is still JavaScript, and compiling mostly just removes the types. So knowing JavaScript well, like closures, this and the event loop, matters as much as knowing the types.

Q: What happens to your types when TypeScript code runs?
A: Nothing, they're gone. Types are erased when the code is compiled, so the JavaScript that runs has no type checks. That's why data from an API, a form or JSON.parse isn't checked against your types at all.

Q: What's the difference between type checking and transpiling TypeScript?
A: Type checking finds errors. Transpiling turns .ts files into .js by removing the types. tsc does both, but tools like Vite, esbuild and tsx only strip the types without checking them, which is why they're fast. So a dev server can run code that has type errors. That's why projects also run tsc --noEmit in the build and in CI.

Q: How do you run TypeScript code in Node?
A: Compile with tsc to a dist folder and run node dist/index.js, the usual production setup. In development, a tool like tsx runs .ts files directly with no build step. Newer versions of Node can also run .ts files by stripping the types. The last two don't type-check, so you still run tsc for that.

Q: What is tsconfig.json, and which options matter most?
A: It's the config file that tells the compiler which files to include and how strictly to check them. The options to know: strict turns on the safety checks, target sets the JavaScript version to output, and module settings control how imports work.

Q: What does strict mode turn on, and why should you use it?
A: strict is one switch that turns on a family of safety checks. The big ones are strictNullChecks, which makes you handle null and undefined, and noImplicitAny, which errors when a type would silently become any. Start new projects with it on.

Q: What does strictNullChecks do, and why is it the most valuable strict option?
A: It makes null and undefined their own types, so a value that might be missing must be typed User | null, and you have to check it before use. Without it, you get the classic "cannot read properties of undefined" crash at runtime.

Q: What is structural typing in TypeScript?
A: TypeScript compares types by their shape, not their name. If an object has all the properties a type requires, it fits, even if it was never declared as that type and even if it has extra properties. This differs from Java or C#, where a class must explicitly declare the interface it implements. It's sometimes called static duck typing.

Q: What are .d.ts files and @types packages?
A: A .d.ts file contains only types, no code, and describes the shape of JavaScript code so TypeScript can check how you use it. Libraries without built-in types get them from community @types packages, like @types/express, installed as dev dependencies.

Q: What's the difference between type space and value space?
A: Types and interfaces exist only at compile time, so you can't log them or pass them to a function. Variables and functions exist at runtime. Classes are both. The error "'User' only refers to a type, but is being used as a value" means you mixed them up.

Q: What does import type do, and why do some projects require it?
A: import type { User } from "./types"; imports only the type, and it's removed when compiling, so nothing loads at runtime. Build tools that compile each file alone can't always tell types from values, so some projects require this marking.

Q: What changed in TypeScript 6 and TypeScript 7?
A: TypeScript 7 is the same language with the compiler rewritten in Go, so builds are much faster, often around 10 times, and the editor responds faster in big projects. Your code doesn't change. TypeScript 6 was the last version with the compiler written in TypeScript, and it mostly cleaned up old options and defaults.

Q: How would you add TypeScript to an existing JavaScript project?
A: Do it gradually. Install typescript and the @types packages, add a tsconfig with allowJs so .js and .ts files can live side by side, then rename files to .ts one at a time, starting with small utility files. Turn on strict early if you can, use unknown rather than any for things you can't type yet, and add a type-check step to CI.

Q: What are the downsides of TypeScript?
A: You need a build step and config, writing types takes time, and complex types can be hard to read. The biggest trap is false confidence: types are erased, so data from APIs can still be the wrong shape at runtime unless you validate it.

Q: How do you read a long TypeScript error message?
A: Start with the first line, which names the problem, usually "Type A is not assignable to type B", where A is what you have and B is what was expected. The last indented line usually names the exact property that doesn't match. Hover in your editor to see the inferred types.

Q: What does noUncheckedIndexedAccess do?
A: Normally arr[5] on a string[] is typed string, even though the index might be out of range. With noUncheckedIndexedAccess, index access returns string | undefined, so you have to check before using it. It catches off-by-one and missing-key bugs, but it isn't part of strict because it adds extra checks in places where you know the index is valid.

Q: How does TypeScript help even when you write plain JavaScript?
A: Editors like VS Code use TypeScript's language server for JavaScript files too, so you get autocomplete, go-to-definition and hover info in .js files. Adding // @ts-check at the top of a .js file turns on real type errors, and JSDoc comments like /** @param {string} name */ supply the types.
