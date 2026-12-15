# Set: Objects, Arrays and Tuples
Description: Typing objects, optional and readonly properties, arrays, tuples, index signatures and Record, Maps and Sets, excess property checks, Object.keys, and reusing parts of existing types.

Q: How do you describe the shape of an object in TypeScript?
A: List its properties and their types: type User = { id: number; name: string; avatarUrl?: string }. Then annotate values with it: const u: User = {...}. TypeScript checks the required properties are present and gives autocomplete. Give the shape a name once it's reused.

Q: What does an optional property mean, and how is it different from a property typed as string | undefined?
A: email?: string means the property can be left out entirely. email: string | undefined means the property must be written, but can be undefined. Reading either gives string | undefined, so you must check it. Use ? for genuinely optional fields.

Q: What does readonly do on a property or an array?
A: readonly id: number makes assigning to that property a compile error, and readonly string[] removes methods like push and sort. It's good for props and config. It's compile-time only and shallow, so nested objects can still be changed.

Q: How do you type an array, and what is a tuple?
A: An array of one type is string[]. A tuple is an array with a fixed length where each position has its own type: let entry: [string, number] = ["age", 30]. useState returns a tuple, which is why const [count, setCount] gets precise types.

Q: What is an index signature, and when do you use one?
A: An index signature types an object used as a dictionary with unknown keys: type Scores = { [name: string]: number }. Record<string, number> means the same and is more common. Reading a missing key still types as number, so check for undefined.

Q: What is Record<K, V>, and when is it useful?
A: Record<K, V> is an object type with keys K and values V. With string keys it's a dictionary. With a union of keys it's exhaustive: Record<Status, string> must have an entry for every status, so adding a status causes an error until you add its label.

Q: What are excess property checks?
A: When you assign an object literal directly to a typed variable, TypeScript errors on properties the type doesn't have, which catches typos like emial. It only applies to fresh object literals: build the object first and extra properties are allowed.

Q: Why does Object.keys(obj) return string[] instead of the object's own keys?
A: An object typed { a: number } might have extra properties at runtime, so TypeScript can't promise every key is "a". Object.keys gives string[], and then obj[key] errors. If you know the exact keys, cast: Object.keys(obj) as (keyof typeof obj)[].

Q: How do you type Maps and Sets?
A: Pass the key and value types: new Map<string, User>() and new Set<number>(). Without them, an empty new Map() is Map<any, any>. map.get(id) returns User | undefined, so check the result before using it.

Q: How do you get the type of a property or an array element from an existing type?
A: Use an indexed access type, which reads a type the way you read a value: User["address"] is the type of the address property. For arrays, index with [number] to get the element type: ProductsResponse["items"][number].

Q: How should you organize types for nested data?
A: Name the pieces and compose them instead of writing one giant inline type: type OrderItem = {...}; type Order = { id: string; items: OrderItem[]; shippingAddress: Address }. Pieces can be reused and error messages get shorter. Keep shared types in one exported place.
