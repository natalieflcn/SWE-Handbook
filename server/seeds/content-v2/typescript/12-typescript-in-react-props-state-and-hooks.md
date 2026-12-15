# Set: TypeScript in React: Props, State and Hooks
Description: Typing component props and children, React.FC, optional props with defaults, callback props, useState, useRef, useReducer, Context and custom hooks, and typing ref props in React 19.

Q: How do you type a React component's props?
A: Define a type for the props object and annotate the destructured parameter: type UserCardProps = { name: string; isAdmin?: boolean }; function UserCard({ name, isAdmin = false }: UserCardProps). Missing or misspelled props then become compile errors, and the editor autocompletes them.

Q: How do you type the children prop, and what's the difference between ReactNode and JSX.Element?
A: Type children as React.ReactNode, which covers everything React can render: elements, strings, numbers, arrays and null. JSX.Element is only a single element, so children typed that way would reject plain text like <Card>Hello</Card>.

Q: Should you use React.FC to type components?
A: You can, but you don't have to, and many teams don't. React.FC<CardProps> types the props and return value, but plain functions with typed props are simpler and work with generic components. The props type is what matters, so follow the codebase's convention.

Q: How do optional props and default values work together in TypeScript?
A: Mark the prop optional in the type and give it a default when destructuring: function Button({ size = "md" }: ButtonProps). Callers can leave size out, and inside the component it's never undefined. Without a default, an optional prop must be checked.

Q: How do you type a callback prop, like onSelect or onDelete?
A: Give it a function type in the props: onToggle: (id: string) => void. The child calls onToggle(todo.id), and the parent passes any function that matches, with parameters typed through context. Use void as the return type unless the parent needs a value.

Q: How do you type useState, and when do you need to pass the type explicitly?
A: Usually you don't: useState(0) is inferred as a number. Pass a type when the initial value doesn't describe every value the state will hold: useState<User | null>(null), because plain null would make it null forever, or useState<Todo[]>([]), because [] would be never[].

Q: How do you type useRef for a DOM element and for a value you want to keep between renders?
A: For a DOM element, pass the element type and null: useRef<HTMLInputElement>(null), then <input ref={inputRef} />. ref.current is HTMLInputElement | null, so check it or use inputRef.current?.focus(). For a mutable value like a timer id, include the empty state in the type.

Q: How do you type useReducer?
A: Type the actions as a discriminated union: type Action = { type: "increment" } | { type: "add"; amount: number }. In the reducer's switch on action.type, each case is narrowed, so action.amount only exists where it should, and dispatch({ type: "add" }) without an amount is a compile error.

Q: How do you type a Context so components don't need null checks everywhere?
A: Create the context with a null default, then wrap it in a custom hook that checks once: const ctx = useContext(AuthContext); if (!ctx) throw new Error("useAuth must be used inside AuthProvider"); return ctx; Components then get the value with no null, and misuse fails loudly.

Q: How do you type a custom hook that returns a tuple, like [value, toggle]?
A: Returning an array literal gives a mixed array type, so each destructured item gets the whole union. Fix it with return [on, toggle] as const, or annotate the return type: [boolean, () => void]. If a hook returns more than two or three values, return an object instead.

Q: How do you type a state setter passed down as a prop?
A: Its type is React.Dispatch<React.SetStateAction<string>>, which accepts a value or an updater function. It works, but passing a narrower callback like onFilterChange: (value: string) => void is often better, because the child doesn't depend on how the parent stores its state.

Q: How do you type a ref prop on your own component in React 19?
A: In React 19, ref is an ordinary prop on function components, so forwardRef isn't needed. Add it to the props type: ref?: React.Ref<HTMLInputElement>, then destructure it and pass it to the element.
