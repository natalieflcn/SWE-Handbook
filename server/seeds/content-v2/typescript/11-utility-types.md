# Set: Utility Types
Description: The built-in utility types: Partial, Required, Pick, Omit, Exclude, Extract, NonNullable, ReturnType, Parameters and Awaited, and how to combine them to derive create and update types.

Q: What are utility types?
A: Utility types are generic types built into TypeScript that turn one type into another, so you derive related types instead of copying them. Partial<User> makes every field optional, Pick<User, "id" | "name"> keeps two fields. When User changes, the derived types update too.

Q: What do Partial and Required do?
A: Partial<T> makes every property optional, so Partial<User> accepts {} or a few fields. It's the usual type for update payloads like a PATCH body. Required<T> does the opposite and removes every ?. Both are shallow.

Q: What do Pick and Omit do?
A: Pick<T, Keys> keeps only the listed properties, and Omit<T, Keys> keeps everything except them: Omit<User, "passwordHash"> is a public user. Gotcha: Omit doesn't check that the keys exist, so a typo silently removes nothing.

Q: How would you type the create and update payloads for a resource from one User type?
A: Derive them from User so they stay in sync: type NewUser = Omit<User, "id" | "createdAt"> for creation, since the database generates those, and type UserUpdate = Partial<NewUser> for a PATCH. Adding a field to User then updates both.

Q: What do Exclude and Extract do?
A: They work on union types, not object properties. Exclude<"admin" | "editor" | "viewer", "admin"> removes members, giving "editor" | "viewer". Extract keeps only the matching members. Use them to build a narrower set of options.

Q: What's the difference between Omit and Exclude?
A: Omit works on an object type and removes properties: Omit<User, "password">. Exclude works on a union and removes members: Exclude<Status, "deleted">. Mixing them up gives odd results: Exclude<User, "password"> just returns User unchanged.

Q: What does NonNullable do?
A: NonNullable<T> removes null and undefined from a type: NonNullable<string | null | undefined> is string. It's useful when a type comes from elsewhere, like an optional prop, and you need the version that's definitely present.

Q: What do ReturnType and Parameters do?
A: They extract types from a function type, which you get with typeof. ReturnType<typeof createStore> is whatever createStore returns, and Parameters<typeof sendEmail> is a tuple of its parameter types. They're useful when a library doesn't export those types.

Q: What does Awaited do?
A: Awaited<T> gives the type a promise resolves to, unwrapping nested promises: Awaited<Promise<User>> is User. It's usually combined with ReturnType for async functions: type UserResult = Awaited<ReturnType<typeof fetchUser>>, since ReturnType alone would give Promise<User>. It's also how TypeScript types await and Promise.all internally.

Q: How do you combine utility types for more specific shapes?
A: Nest and intersect them. Partial<Pick<User, "name" | "email">> means name and email, both optional. "id required, everything else optional" is Pick<User, "id"> & Partial<Omit<User, "id">>. If it gets hard to read, name it with a type alias.
