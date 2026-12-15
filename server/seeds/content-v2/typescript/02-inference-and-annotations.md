# Set: Inference and Annotations
Description: How TypeScript works out types on its own, when to write annotations, widening and literal types, as const, satisfies, and why assertions are different from annotations.

Q: What is type inference in TypeScript?
A: TypeScript works out types from your code without you writing them. let count = 0 is a number and const names = ["a", "b"] is a string[]. Hover over a variable to see what was inferred. Because of this, most code needs few annotations.

Q: What is a type annotation, and when should you write one?
A: An annotation is a type you write after a name: let name: string. Always annotate function parameters, because TypeScript can't guess what callers will pass. Also annotate variables that start empty, like let user: User | null = null.

Q: Should you annotate everything to make the code clearer?
A: No. Annotating what TypeScript already infers is noise, and it can make types worse: const status: string = "idle" throws away the precise literal type. A good rule is to annotate the boundaries: function parameters, exported functions and public objects like props and API responses. Let inference handle the inside of functions.

Q: Why does let x = "hi" infer string, but const x = "hi" infer the type "hi"?
A: A let variable can be reassigned, so TypeScript gives it the wider type string. A const can never change, so it keeps the exact literal type "hi". This matters when passing a value to something expecting a union like "GET" | "POST".

Q: Why are an object's property types widened even when the object is declared with const?
A: const only stops you reassigning the variable; the object's properties can still change. So const req = { method: "GET" } gives method the type string, not "GET", and passing req to something that expects "GET" | "POST" fails. You can fix it by annotating the object with its type, or by adding as const after the object.

Q: What does as const do?
A: It tells TypeScript to infer the narrowest, read-only type. const ROLES = ["admin", "editor"] as const is a readonly tuple of those exact strings, not string[]. You can then derive a union from it: type Role = (typeof ROLES)[number].

Q: What does satisfies do, and how is it different from an annotation?
A: satisfies checks that a value matches a type but keeps the more precise type TypeScript inferred, while an annotation replaces it with the type you wrote. So with satisfies Record<string, string>, TypeScript still knows exactly which keys exist and catches routes.hmoe.

Q: What's the difference between a type annotation and a type assertion?
A: An annotation asks TypeScript to check that a value really is a User. An assertion, {} as User, tells it to trust you and skip the check, so it compiles even with every property missing. Prefer annotations, and use as only when you truly know better.

Q: When should you annotate a function's return type?
A: It's optional, since return types are inferred. Annotating helps when you want the error at the function rather than in every caller: with function getUser(): Promise<User>, forgetting a field shows up inside getUser. It's good for exported functions, where the return type is a contract. For small internal helpers and callbacks, inference is fine.

Q: What type does an empty array get, and why does it cause errors?
A: It depends on where it appears. In places like useState([]) or an object property { items: [] }, it becomes never[], an array that can't hold anything, so pushing a string errors with "not assignable to parameter of type 'never'". The fix is to say what the array will hold: const items: string[] = [] or useState<string[]>([]).

Q: What is contextual typing?
A: TypeScript infers a function's parameter types from where it's used. In [1, 2, 3].map(n => n * 2), n is a number because map knows the array holds numbers. If you define the function separately, the context is lost and you need to annotate.

Q: What are the basic types in TypeScript, and why should you write string and not String?
A: The primitives match JavaScript's: string, number (no separate integer type), boolean, bigint, symbol, null and undefined. On top come arrays like string[], object types, unions, and special types like any, unknown, never and void. Always use lowercase string, not String: the capitalized names refer to wrapper objects you almost never want.

Q: How does TypeScript infer the return type of an async function?
A: An async function always returns a promise, so if the body returns a User, the inferred return type is Promise<User>. If you annotate it, the annotation must be a Promise type: async function getUser(): User is an error. Inside, you just return a User and TypeScript wraps it for you.
