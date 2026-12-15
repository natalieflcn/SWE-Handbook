# Set: Hooks, Refs and Custom Hooks
Description: What hooks are and the rules for using them, how useRef works, and how to write and reuse custom hooks.

Q: What are hooks, and what are the most common built-in ones?
A: Hooks are functions that let function components use React features like state, effects and context. The common ones are useState for state, useEffect for side effects, useRef for mutable values and DOM nodes, useContext for shared values, and useReducer for complex state. Their names start with use.

Q: What are the rules of hooks, and why do they exist?
A: Call hooks only at the top level of a function component or a custom hook, never inside loops, conditions or nested functions. React identifies each hook by the order it's called. If the order changes between renders, state gets matched to the wrong hook.

Q: Why can't you call a hook conditionally, and what do you do instead?
A: A conditional hook changes the order of hook calls between renders, so React gives the wrong stored value to later hooks. Always call the hook, and put the condition inside it or in the code that uses the result. Or split the part with the hook into a child component and render that conditionally.

Q: What does useRef return, and how is it different from state?
A: useRef(initial) returns an object { current: initial } that stays the same across renders. Changing ref.current doesn't trigger a re-render, unlike state. Use it to hold a DOM element or a value that must persist without rendering, like a timer id. Use state for anything shown on screen.

Q: How do you use a ref to access a DOM element?
A: Create a ref with useRef(null) and attach it: <input ref={inputRef} />. After rendering, React sets inputRef.current to the DOM node. Use it in an effect or event handler, for example inputRef.current.focus(), for things like focus, scrolling or measuring.

Q: How do you pass a ref to a child component?
A: In React 19, ref is a normal prop on function components. The parent passes ref={inputRef} and the child hands it to a DOM element: function Field({ ref }) { return <input ref={ref} />; }. Before React 19 you had to wrap the child in forwardRef.

Q: What is a custom hook, and when should you write one?
A: A custom hook is a function whose name starts with use and that calls other hooks, so you can reuse stateful logic across components. Write one when several components need the same state and effects, such as form handling or fetching. It returns whatever the caller needs.

Q: Do two components that use the same custom hook share state?
A: No. A custom hook shares logic, not state. Each call creates its own state and effects for the component that calls it, just as if the code had been written inline. If you want components to share the same data, lift the state to a common parent, or use context or a store.

Q: Why do custom hooks have to start with use?
A: It's a convention that tooling relies on. The lint plugin checks the rules of hooks only for functions named use something, and the name tells readers the function calls hooks and can't be called conditionally.

Q: How would you write a custom hook that persists state in localStorage?
A: Wrap useState with a lazy initial value read from localStorage, and an effect that writes when the value changes: const [value, setValue] = useState(() => JSON.parse(localStorage.getItem(key)) ?? initial); useEffect(() => { localStorage.setItem(key, JSON.stringify(value)); }, [key, value]); return [value, setValue]. Components use it like useState.

Q: Can you share logic that has no state or effects, and when is a hook the wrong choice?
A: Yes. If the logic doesn't use any React features, such as formatting a date or calculating a total, write a normal JavaScript function and import it. A hook is only needed when the logic calls other hooks. If what you share is UI, use a component. Making everything a hook makes simple code harder to test and read.

Q: How would you write a custom hook for debouncing a value?
A: Keep the debounced value in state and update it from a timer in an effect: function useDebounce(value, delay) { const [debounced, setDebounced] = useState(value); useEffect(() => { const id = setTimeout(() => setDebounced(value), delay); return () => clearTimeout(id); }, [value, delay]); return debounced; }. Each new value clears the previous timer.
