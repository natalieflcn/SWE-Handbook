# Set: Functions
Description: Typing parameters and return values, function types, optional, default and rest parameters, destructured parameters, callbacks, async functions, overloads, and functions that never return.

Q: How do you type a function's parameters and return value?
A: Put a type after each parameter and, optionally, after the parameter list for the return: function add(a: number, b: number): number { return a + b; }. Parameters need types, since TypeScript can't infer them. The return type is inferred if you leave it out.

Q: How do you write the type of a function itself?
A: Use a function type expression: type Formatter = (value: number) => string. A function assigned to that type gets its parameter types from it. Function types are mostly used for callbacks and props, like onChange: (value: string) => void.

Q: How do you type optional and default parameters?
A: An optional parameter takes a ?: function greet(name: string, greeting?: string). Inside, greeting is string | undefined, so you must handle the missing case. A default value, greeting = "Hello", makes it optional and gives it the type string.

Q: How do you type rest parameters?
A: A rest parameter collects the remaining arguments into an array, so annotate it as an array: function sum(...nums: number[]): number. Calls like sum(1, 2, 3) are then checked.

Q: How do you type a destructured object parameter, and what's the common mistake?
A: The type goes after the whole pattern: function createUser({ name, age }: { name: string; age?: number }), or use a named type. The common mistake is { name: string }, which isn't a type: in destructuring it means rename name to a variable called string.

Q: How do you type a callback parameter?
A: Write the callback's function type where the parameter is declared: function fetchUsers(onDone: (users: User[]) => void). Callers can then pass an inline function, and its parameters are typed through context, so you don't annotate them.

Q: How do you type an async function?
A: Its return type is a Promise of whatever it returns: async function getUser(id: string): Promise<User>. Awaiting it gives a User. Careful: res.json() returns any, so TypeScript accepts it as a User without checking. Runtime validation is what makes it true.

Q: What are function overloads, and when would you use them?
A: Overloads give one function several call signatures, so the return type can depend on the arguments: function parse(input: string): Data; function parse(input: string[]): Data[]; followed by one implementation. A union or generic is usually simpler, so use overloads only when needed.

Q: What return type should a function have when it might not find a result?
A: Put the missing case in the return type: function findUser(id: string): User | undefined, like Array find. Callers then have to check for undefined, so it can't be forgotten. Throwing an error is the alternative when a missing value is truly exceptional.

Q: What's the return type of a function that always throws?
A: never, because it never returns normally: function fail(message: string): never { throw new Error(message); }. TypeScript knows code after a call to it can't run, so const user = users.find(...) ?? fail("missing") gives user the type User.
