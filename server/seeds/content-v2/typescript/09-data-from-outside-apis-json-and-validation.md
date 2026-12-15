# Set: Data from Outside: APIs, JSON and Validation
Description: Why types don't protect you from runtime data, casting versus validating, Zod and z.infer, typing fetch helpers, env vars, JSON.parse, URL params and dates, and sharing types with the server.

Q: Why can't TypeScript protect you from bad data coming from an API?
A: Types only exist while compiling, but API data only exists at runtime. res.json() returns any, so whatever type you give it is just your claim. If the backend renames a field, your code still compiles and breaks at runtime. The same goes for forms, localStorage and request bodies.

Q: What's wrong with writing const user = (await res.json()) as User?
A: It's a cast, not a check. It tells TypeScript to treat the data as a User without looking at it, so a missing field or an error response passes as valid. Safer is to treat the result as unknown and validate it where it enters your code.

Q: How do you validate external data at runtime in a TypeScript app?
A: Check the data at the boundary where it enters your code, and trust your types only after that. A schema library like Zod lets you describe the expected shape once, parse the data, and get either typed data or a clear error.

Q: How does Zod work with TypeScript?
A: You define a schema as a runtime value: const UserSchema = z.object({ id: z.number(), email: z.string() }). Then type User = z.infer<typeof UserSchema> derives the TypeScript type from it, so the two can't drift apart. UserSchema.parse(data) checks the data and returns it typed.

Q: What's the difference between parse and safeParse in Zod?
A: parse returns the typed data or throws a ZodError. safeParse never throws: it returns { success: true, data } or { success: false, error }. Use safeParse for user input, like a request body, where you want to send back the validation errors.

Q: How would you type a reusable fetch helper?
A: A generic getJson<T>(url): Promise<T> is common, but T is only a cast, because nothing checks the response. A safer version takes a Zod schema and ends with return schema.parse(await res.json()), so callers get inferred types and bad responses fail with a clear error.

Q: Why is process.env.SOMETHING typed string | undefined, and how should you handle it?
A: Any environment variable might not be set, so Node types it string | undefined, and every value is a string, even PORT=3000. Validate them once at startup, for example with a schema, and export a typed config object, so a missing variable fails immediately.

Q: What does JSON.parse return, and how should you handle it?
A: JSON.parse returns any, so whatever you assign it to looks typed but isn't checked. Treat the result as unknown and validate it with a schema or type predicate. Also wrap it in try/catch, because invalid JSON throws.

Q: How should you type URL params and query strings?
A: As strings, because that's all they are: req.params.id in Express is a string, and React Router's useParams gives string | undefined. Convert and validate before use, like Number(req.params.id) and a check that it's an integer. Typing an id param as a number is a lie the compiler can't catch.

Q: Why do dates cause problems when typing API responses?
A: JSON has no date type, so a Date on the server arrives as an ISO string. If your type says createdAt: Date, calling getTime() compiles but crashes at runtime. Type it as string and convert with new Date(...), or let a schema like z.coerce.date() do it.

Q: How do you share types between a React frontend and an Express backend?
A: Put the types, or better the Zod schemas, in a shared folder or package that both apps import, so changing the API shape breaks the client build instead of production. Shared types should describe what goes over the wire, like dates as strings, not internal database rows.
