# Set: Interfaces, Type Aliases and Intersections
Description: Interfaces versus type aliases, extending and declaration merging, intersection types and their conflicts, and how classes use implements, access modifiers and parameter properties.

Q: What is an interface in TypeScript?
A: An interface names the shape of an object: interface User { id: number; name: string }. It can extend others, and a class can promise to match one with implements. Like all types, it's erased at compile time, so it costs nothing at runtime.

Q: What is a type alias?
A: A type alias gives a name to any type, with type Name = .... Unlike an interface, it isn't limited to object shapes: it can name a union, a tuple or a function type. It's just another name, not a new type.

Q: What's the difference between an interface and a type alias, and which should you use?
A: For plain object shapes they're nearly interchangeable. Only type can describe unions and tuples, while interfaces can be extended and reopened with declaration merging. The honest answer: both work, so follow one convention across the codebase.

Q: What is declaration merging?
A: If you declare two interfaces with the same name, TypeScript merges them into one. Type aliases can't do this. It's how you add properties to types you don't own, like Express's Request. The downside is that an accidental duplicate name merges silently.

Q: How do you extend one object type with another?
A: With interfaces, use extends: interface Admin extends User { permissions: string[] }. With type aliases, use an intersection: type Admin = User & { permissions: string[] }. The difference shows with conflicting properties: extends errors right away, while & silently combines them.

Q: What is an intersection type?
A: A & B is a type that has everything from both A and B, so a value must satisfy both. It combines object types: type Post = PostFields & WithTimestamps. In React it's common for adding your own props to a native element's props.

Q: Why does a union of two object types give you fewer usable properties, while an intersection gives you more?
A: A union A | B allows more values, but you don't know which one you have, so you can only use the properties they share. An intersection A & B allows only values that are both, so every property of A and B is guaranteed. More possible values means fewer guaranteed properties.

Q: What happens when you intersect object types with conflicting properties?
A: TypeScript intersects the property types too. { id: string } & { id: number } gives id the type never, so no real value can satisfy it. interface extends reports this conflict immediately, which is why it's safer for building on a type.

Q: How does a class use an interface with implements?
A: implements makes TypeScript check that a class has everything an interface requires and report anything missing. It's only a check and adds no code. Because of structural typing, any object with the right shape is accepted anyway, whether or not its class says implements.

Q: What do public, private and protected do in TypeScript, and how do they differ from #private fields?
A: public (the default), private and protected are checked at compile time only. In the running JavaScript a private field is an ordinary property anyone can read. JavaScript's own #field syntax is enforced at runtime, so use it when privacy has to be real.

Q: What are parameter properties, and why do some teams avoid them?
A: constructor(private readonly db: Database) {} is a shorthand that declares a field and assigns the argument in one place. It's common in Angular and NestJS. Because it generates code instead of just removing types, tools that only strip types can't run it, so some teams avoid it.
