# Set: Unions, Literal Types and Enums
Description: Union and literal types, discriminated unions for modeling state, exhaustiveness checks with never, enums and their alternatives, and deriving unions from constants.

Q: What is a union type?
A: A union, written A | B, means a value can be any one of those types: let id: string | number. Because TypeScript doesn't know which one you have, you can only use what both share until you narrow it with a check like if (typeof id === "string"). Unions model values that vary, like a value that might be missing (User | undefined).

Q: What is a literal type?
A: A literal type is a single exact value used as a type: "GET", 404 or true. Combined into a union they describe a fixed set of allowed values: type Method = "GET" | "POST" | "PUT" | "DELETE". Then const m: Method = "GTE" is a compile error. They're the TypeScript way to model statuses, roles and button variants.

Q: Why use a union of string literals instead of just string?
A: string accepts anything, including typos like "pendng". A union like type Status = "pending" | "shipped" | "delivered" gives autocomplete and turns typos into compile errors. When you add a new status, the compiler points you to every place that needs updating.

Q: What is a discriminated union?
A: It's a union of object types that share one property with a different literal value in each, like kind: "circle" or kind: "square". Checking that property narrows the whole object, so inside if (shape.kind === "circle") TypeScript knows radius exists. It's used for API results and reducer actions.

Q: How would you type the loading, success and error states of a data fetch?
A: Use a discriminated union instead of separate isLoading, data and error variables: type State = { status: "loading" } | { status: "success"; data: User[] } | { status: "error"; message: string }. Impossible states, like loading and errored at once, can't be written, and data only exists after success.

Q: How do you make TypeScript check that a switch handles every case of a union?
A: Add an exhaustiveness check in the default branch: default: { const unreachable: never = shape; throw new Error("Unhandled case"); }. If every member was handled, shape is never there and it compiles. If someone adds a new member and forgets a case, shape is that new type, which can't be assigned to never, so the build fails right at the switch.

Q: What are enums in TypeScript, and why do many teams avoid them?
A: An enum like enum Role { Admin = "ADMIN" } defines named constants, and unlike most TypeScript it generates real JavaScript code. Many teams avoid it and use a string literal union instead, or an as const object when they need the values at runtime.

Q: How do you get a union type from an array or object of constants?
A: Mark the data as const and derive the type from it, so the values and the type can't drift apart: const ROLES = ["admin", "user"] as const; type Role = (typeof ROLES)[number]; gives "admin" | "user", and ROLES still works for a dropdown.

Q: What's the difference between (string | number)[] and string[] | number[]?
A: (string | number)[] is one array that can mix both, like ["a", 1, "b"]. string[] | number[] is either an array of only strings or an array of only numbers, never mixed. The parentheses matter: string | number[] without them means a single string or an array of numbers.

Q: What are template literal types?
A: They build string types with backticks: type Side = "top" | "bottom"; type Pos = `${Side}-left` gives "top-left" | "bottom-left". You can also describe patterns like `on${string}`. They show up mostly in libraries, so at junior level it's enough to recognize them.

Q: How do null and undefined fit into union types?
A: With strictNullChecks, null and undefined are their own types, so a value that might be missing must say so: User | null or string | undefined. TypeScript then forces a check before you use it. Teams often use undefined for "not set" and null for "deliberately empty".
