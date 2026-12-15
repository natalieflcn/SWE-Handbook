# Set: TypeScript in React: Events and Reusable Components
Description: Typing change, submit, click and keyboard events, target versus currentTarget, wrapping native elements with ComponentProps, generic components, and props that depend on each other.

Q: How do you type an onChange handler for an input?
A: If you write it inline, onChange={e => setName(e.target.value)}, e is typed for you. For a separate handler, annotate the event: function handleChange(e: React.ChangeEvent<HTMLInputElement>). Use HTMLSelectElement for a select and HTMLTextAreaElement for a textarea.

Q: How do you type a form submit handler?
A: Annotate the event as React.FormEvent<HTMLFormElement>: function handleSubmit(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); ... }. Newer @types/react mark it deprecated in favor of React.SubmitEvent, used the same way. e.currentTarget is the form element.

Q: How do you type click and keyboard events in React?
A: Use the matching event type with the element it's attached to: React.MouseEvent<HTMLButtonElement> for onClick on a button, and React.KeyboardEvent<HTMLInputElement> for onKeyDown on an input, where e.key gives "Enter" and so on.

Q: What's the quickest way to find the right type for a React event?
A: Write the handler inline first, onChange={e => ...}, and hover over e in your editor. TypeScript shows the exact type, like React.ChangeEvent<HTMLInputElement>, which you can copy into a separate handler.

Q: What's the difference between e.target and e.currentTarget in typed React events?
A: e.currentTarget is the element the handler is attached to, so it's typed precisely, like HTMLButtonElement. e.target is whatever element the event started on, maybe a child icon, so it's typed only as EventTarget. When you need the element the handler is on, use currentTarget.

Q: How do you type a component that wraps a native element and accepts all its props?
A: Start from the element's own props with ComponentProps and add yours: type ButtonProps = React.ComponentProps<"button"> & { variant?: "primary" | "secondary" }. Then spread the rest onto the button, so callers can pass onClick, disabled and aria attributes without you listing them.

Q: What is a generic component, and when would you write one?
A: A generic component has a type parameter, so its props depend on the data you give it: function List<T>({ items, renderItem }: { items: T[]; renderItem: (item: T) => React.ReactNode }). With items={users}, T is inferred as User, so renderItem's parameter is typed automatically.

Q: How do you write a generic arrow-function component in a .tsx file?
A: In a .tsx file, const List = <T>(props) => ... doesn't parse, because <T> looks like a JSX tag. Add a trailing comma, <T,>, or use a function declaration, which avoids the problem.

Q: How do you type props where some props only make sense together?
A: Use a discriminated union for the props: type ButtonProps = { as: "link"; href: string } | { as: "button"; onClick: () => void }. Passing href without as="link" is then a compile error, and inside the component you check props.as before using the other props.
