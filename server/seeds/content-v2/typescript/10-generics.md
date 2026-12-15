# Set: Generics
Description: What generics are and why they beat any, inferred and explicit type arguments, constraints, keyof and typeof, generic types, defaults, when not to use them, and reading mapped and conditional types.

Q: What are generics?
A: Generics are type parameters: placeholders for a type that's filled in when the function is used. function first<T>(items: T[]): T | undefined returns a string for a string[] and a User for a User[]. You already use them: Array<T>, Promise<T> and useState<T>.

Q: Why use a generic instead of any?
A: Both accept any type, but any throws the information away, while a generic keeps it. With function first<T>(items: T[]): T | undefined, TypeScript knows the result is a User, so you get autocomplete and typos are caught. With any, first(users).nmae compiles and crashes.

Q: Do you have to pass type arguments to generics explicitly?
A: Usually not: TypeScript infers them, so first(["a", "b"]) sets T to string. You pass them when there's nothing to infer from, like new Map<string, number>(), or when inference is too narrow, like useState<User | null>(null).

Q: What is a generic constraint?
A: A constraint limits what a type parameter can be, using extends, so you can use its properties: function findById<T extends { id: string }>(items: T[], id: string). Inside, TypeScript knows every T has an id. Without the constraint, item.id would be an error.

Q: How do you write a function that safely reads an object's property by key?
A: Use two type parameters, with the key limited to the object's keys: function getProperty<T, K extends keyof T>(obj: T, key: K): T[K]. The return type follows whichever key you pass, and a typo in the key is a compile error.

Q: What do keyof and typeof do in a type position?
A: keyof Type gives the union of a type's property names, like "id" | "name". typeof value, used where a type is expected, gives the type of a runtime value. Together, keyof typeof obj gives the keys of an actual object. Don't confuse it with JavaScript's runtime typeof.

Q: How do you write a generic type or interface?
A: Add type parameters after the name and use them inside: type ApiResponse<T> = { data: T; error: string | null }. Then fill them in where used: ApiResponse<User>. One definition covers a whole family of shapes instead of copying a type for each.

Q: What are default type parameters?
A: A type parameter can have a default used when no argument is given: type ApiResponse<T = unknown> = { data: T }. Then plain ApiResponse means ApiResponse<unknown>. You'll mostly see this in library types.

Q: When should you not use a generic?
A: When the type parameter doesn't connect anything. A generic is useful when it links two places, like input to output. function logValue<T>(value: T) uses T only once, so it adds nothing over unknown. Don't make it generic until you need it for a second type.

Q: What is a mapped type?
A: A mapped type builds a new object type by going over the keys of another: type Optional<T> = { [K in keyof T]?: T[K] } makes every property optional. Partial, Readonly and Pick are built this way. At junior level, being able to read one is enough.

Q: What is a conditional type?
A: A conditional type picks one type or another depending on a condition, like a ternary for types: type IsString<T> = T extends string ? true : false. Built-in helpers like NonNullable and ReturnType use them. You'll mostly read these, not write them.
