# Set: State, Events and Forms
Description: useState and how updates behave, immutable updates, event handlers, controlled inputs, derived state, lifting state and choosing where state lives.

Q: What is state, and when should something be state?
A: State is data a component remembers between renders that should update the screen when it changes. If a value doesn't change, make it a constant. If it can be computed from other state or props, compute it. If it changes but doesn't affect the UI, like a timer id, use a ref.

Q: What does useState return and how do you use it?
A: useState(initialValue) returns the current value and a setter: const [count, setCount] = useState(0). The initial value is only used on the first render. Calling setCount(5) stores the new value and re-renders the component.

Q: How does useState differ from an ordinary variable in a component?
A: A regular variable is recreated on every render, so it resets, and changing it doesn't tell React to render again. State is stored by React between renders, and the setter both saves the new value and schedules a re-render. Something that must persist but not affect the screen, like a timer id, belongs in a ref.

Q: Why can't you change state directly?
A: Reassigning or mutating state, like count = 5 or items.push(x), doesn't tell React anything changed, so it doesn't re-render. React also compares old and new values by reference, so changing the same array in place looks like no change. Always call the setter with a new value.

Q: Does calling a setter update the state immediately?
A: No. A setter queues the update and React re-renders later with the new value. Each render sees a fixed snapshot of state, so console.log(count) right after setCount(count + 1) prints the old value. Calling setCount(count + 1) three times in one handler only adds one, because each call sees the same count.

Q: When should you use the functional form of a state setter?
A: Use it whenever the new state depends on the previous state: setCount(c => c + 1). React passes in the latest value, so several updates in one handler stack correctly, while setCount(count + 1) uses the value captured by that render, which may be stale.

Q: How do you update objects and arrays in state?
A: Create a new object or array and pass it to the setter. For objects, spread the old one and override: setUser({ ...user, name }). To add to an array use [...items, item], to remove use filter, and to change one item use map. Avoid push, splice and direct assignment, which mutate the existing value.

Q: Should related values go in one state object or in separate state variables?
A: Group values that change together, such as the fields of a form, and keep unrelated values in separate state variables so each update stays simple. With one object you must copy the rest when updating one field: setForm({ ...form, name }). If values depend on each other, like status and error, consider useReducer.

Q: What happens to a component's state when it re-renders, and when is it reset?
A: State is kept between re-renders: React stores it for each component instance. It resets when the component unmounts, or when React treats it as a different instance, such as when its key changes or it appears in a different place in the tree.

Q: What is lazy initial state in useState?
A: If the initial value is expensive to compute, pass a function: useState(() => readFromStorage()). React calls it only on the first render. With useState(readFromStorage()), the function runs on every render. Pass the function itself, not its result.

Q: What's the catch with initializing state from a prop?
A: The initial value is read only on the first render, so later changes to the prop don't update the state. useState(props.value) copies the value once. If the state should follow the prop, use the prop directly. To reset the state when something changes, give the component a key tied to that value.

Q: How do you pass an event handler, and what's wrong with onClick={handle()}?
A: Pass the function itself, not a call to it: onClick={handleClick}. With handle() in the braces, the function runs during render, which can cause a render loop. To pass arguments, wrap it in an arrow function: onClick={() => handleDelete(id)}.

Q: How does React handle events, and how do they differ from DOM events?
A: React wraps the native event in a synthetic event that works the same across browsers. Handlers are camelCase props like onClick and onChange. Call e.preventDefault() to stop default behavior, like a form reloading the page, and e.stopPropagation() to stop bubbling to parents.

Q: What's the difference between controlled and uncontrolled inputs?
A: A controlled input keeps its value in React state: <input value={name} onChange={e => setName(e.target.value)} />. React is the single source of truth, so validation and resetting are easy. An uncontrolled input keeps its value in the DOM, and you read it with a ref when needed.

Q: How do you handle a form submission in React?
A: Put an onSubmit handler on the form, not an onClick on the button, so Enter works too. In it, call e.preventDefault() to stop the page reloading, then validate and send the data. Track loading and error state, and reset by setting state back to its initial values.

Q: What is derived state, and why should you avoid duplicating state?
A: Derived state is a value you can calculate from existing state or props, like a filtered list or a total. Compute it during render: const total = items.reduce(...). Don't store it in another useState, because then you must keep two values in sync. Store the minimum and derive the rest.

Q: What does lifting state up mean?
A: When sibling components need the same data, you move the state to their closest common parent. It passes the value down as props, and passes handlers down so children can update it. Lift only as far as needed, because the higher the state, the more components re-render.

Q: How do you manage state in a large app, and when is state local or global?
A: Keep state as local as possible with useState, and lift it to the closest common parent only when siblings need it. Use Context for global values that rarely change, like the theme or logged-in user. When global state gets complex, use a store such as Redux Toolkit or Zustand. Server data is usually best handled by a library like TanStack Query.

Q: How do you decide which component should own a piece of state?
A: Find every component that uses the state, then put it in their closest common parent. If only one component uses it, keep it there. Also ask whether it can be derived instead of stored, and consider the URL if it should be shareable, like filters or a selected page.

Q: What are common naming conventions for handlers and state?
A: Name state and its setter as a pair: [items, setItems]. Name handlers inside a component with a handle prefix, like handleAddItem, and callback props with an on prefix, like onAddItem. These are conventions, not rules, but they make code easier to read.
