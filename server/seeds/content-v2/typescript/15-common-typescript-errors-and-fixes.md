# Set: Common TypeScript Errors and Fixes
Description: What the errors you'll see most often mean and how to fix them properly: possibly undefined, not assignable, missing properties, implicit any, indexing with a string, missing declarations and more.

Q: What does "Object is possibly 'undefined'" (or "'x' is possibly 'null'") mean, and how do you fix it?
A: The value's type includes undefined or null, like the result of Array find or document.querySelector, and you're using it as if it's always there. Handle the missing case with an if check, optional chaining or a ?? default. Avoid silencing it with !, because it's a real possible crash.

Q: What does "Type 'string' is not assignable to type '"admin" | "user"'" usually mean?
A: A value was widened to string, so TypeScript can't prove it's one of the allowed literals. It happens with let variables and object properties like const opts = { role: "admin" }. Fix it by annotating where the value is created, or using as const.

Q: What does "Property 'x' does not exist on type 'Y'" mean?
A: TypeScript can't find that property on the type you have. Common causes are a typo, a missing property in your type, or a union you haven't narrowed yet. Fix the cause by narrowing or updating the type, rather than casting to any.

Q: What does "Type 'X' is missing the following properties from type 'Y'" mean?
A: You're passing an object that doesn't have every required property of the expected type, common with mock data or missing React props. Supply the missing fields, mark them optional with ? if they truly are, or use a smaller type like Pick if the function needs only some.

Q: What does "Parameter 'x' implicitly has an 'any' type" mean?
A: TypeScript can't work out a parameter's type, so it would fall back to any, and noImplicitAny makes that an error. It happens with unannotated parameters and callbacks defined outside where they're used. Annotate the parameter, or move the callback inline so context types it.

Q: What does "Element implicitly has an 'any' type because expression of type 'string' can't be used to index type" mean?
A: You're reading obj[key] where key is a plain string, but the object only has specific keys. Fix it by typing the key as keyof typeof obj, or by typing the object as Record<string, string> if it really can have any key.

Q: What does "Argument of type 'string | undefined' is not assignable to parameter of type 'string'" mean?
A: You're passing a value that might be undefined to something that needs a definite value, like process.env.X, useParams() or a find() result. Check it first, for example if (!id) return <NotFound />;, and TypeScript narrows it to string. A ?? default also works.

Q: What does "Could not find a declaration file for module 'x'" mean?
A: The package is plain JavaScript with no types. First try installing community types: npm i -D @types/x. If none exist, add a declaration file with declare module "x";, which types the whole module as any.

Q: What does "No overload matches this call" mean, and how do you read it?
A: The function has several signatures and your arguments fit none of them. TypeScript lists why each failed, and the last is usually most relevant. A common case is reduce with {} as the start value: type it with items.reduce<Record<string, number>>(...).

Q: Why might the app build and run even though the editor shows type errors?
A: Vite, esbuild and tsx only remove types, they don't check them, so the dev server and vite build can succeed with errors. Only tsc type-checks, so your build script and CI should run tsc --noEmit.

Q: What does "Cannot redeclare block-scoped variable" mean in a .ts file that seems fine?
A: TypeScript treats a file with no import or export as a script, so its top-level variables share one global scope with other files. Two files that both declare const name clash. Make the file a module by adding an import or export, even export {};.
