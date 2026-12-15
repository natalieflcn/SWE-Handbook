# Set: How React Renders
Description: Render triggers and phases, the virtual DOM, reconciliation and keys, Fiber, batching, pure render logic and the tools for avoiding extra re-renders.

Q: What triggers a render in React?
A: There are two triggers: the initial render of the app, and a state update. A state update re-renders that component and, by default, all of its children, not the whole app. Changing a plain variable or a ref triggers nothing.

Q: What are the phases of a React update, and what happens when you call a setter?
A: Calling a setter doesn't change state immediately. React queues the update and schedules a render. In the render phase it calls your components and compares the result with the previous tree. In the commit phase it applies only the needed changes to the DOM. Then the browser paints.

Q: What's the difference between the render phase and the commit phase?
A: The render phase is calculation only: React runs your components and compares the new result with the previous one, with no visible effect. The commit phase is when React writes the changes to the DOM, and it happens in one go so the user never sees a half-updated UI. Effects run after commit.

Q: Does a re-render mean the DOM is updated?
A: No. A re-render means React called your component again and compared the result with the previous one. Only the differences are written to the DOM. If the output is identical, the DOM isn't touched. Re-rendering is usually cheap; writing to the DOM is the expensive part.

Q: Why do child components re-render when a parent re-renders?
A: By default, React re-renders all children of a component that rendered, even if their props are unchanged, because it can't know whether they depend on something that changed. Usually that's fine. For an expensive child, wrap it in React.memo so it's skipped when its props are the same.

Q: What is the virtual DOM?
A: The virtual DOM is the tree of React elements your components return, a lightweight description of the UI. On a state change React builds a new tree, compares it with the old one and applies only the differences to the real DOM. The value is that you describe the UI and React works out what to update.

Q: What is reconciliation, and what are the rules of the diffing algorithm?
A: Reconciliation is how React decides what changed between two renders so it can reuse the existing DOM. If the element type at a position differs, React destroys the old subtree, including state, and builds a new one. If the type is the same, it keeps the state and updates the props. In lists, keys tell React which item is which.

Q: How can you use the key prop to reset a component's state?
A: A key identifies an instance. If an element at the same position gets a different key, React creates a fresh instance and its state resets. So <Profile key={userId} /> cleanly resets a form whenever the selected user changes, without an effect.

Q: What is Fiber?
A: Fiber is React's internal engine for rendering. Each component instance has a fiber, a long-lived object that stores its props, state and pending work. Fiber makes it possible to split rendering into chunks and prioritize urgent updates.

Q: How is the Fiber tree different from the React element tree?
A: Elements are immutable, short-lived objects recreated on every render, and they describe what you want. Fibers are long-lived, mutable internal nodes that represent actual component instances and hold their state.

Q: What is concurrent rendering, and why does it matter?
A: The render phase has no side effects on the screen, so React can pause or discard it. Features like startTransition and Suspense use this to keep the UI responsive, so an urgent update like typing can interrupt a slow render. Ordinary updates run straight through.

Q: What rules must render logic follow?
A: Render logic is the code at the top level of a component function, and it must be pure: the same props, state and context give the same output. It must not make API calls, start timers, touch the DOM, mutate outside variables or set state. Side effects belong in event handlers or useEffect.

Q: What does it mean for a component to be pure, and why does React care?
A: A pure function returns the same output for the same input and has no side effects. A pure component returns the same JSX for the same props, state and context. React relies on this to render components more than once or skip renders. StrictMode's double render exposes impure code.

Q: What is state update batching?
A: React groups several state updates into one re-render instead of rendering after each. In a click handler that calls setA and setB, there is one render with both changes. Since React 18 this batching is automatic everywhere, including timeouts and promises.

Q: Why shouldn't you call a component as a regular function?
A: Writing Button() instead of <Button /> runs the function inline as part of the caller. It doesn't create a separate component instance, so it gets no state or effects of its own, and its hooks become part of the parent's, which can break the rules of hooks. Always render components with JSX.

Q: Why is setting state during render a problem?
A: Setting state in the component body triggers another render, which sets state again, so you get an infinite loop and a too many re-renders error. Do the update in an event handler or an effect, or derive the value during render instead.

Q: What does React.memo do, and when is it useful?
A: React.memo wraps a component so React skips re-rendering it when its props are shallow-equal to last time, even if the parent re-rendered. It helps when a component is expensive. It only works if props are stable, so function and object props need useCallback or useMemo.

Q: What's the difference between useMemo and useCallback?
A: useMemo caches the result of a calculation between renders: useMemo(() => sort(items), [items]). useCallback caches the function itself so it keeps the same identity. Use them for expensive work or to keep stable references for memoized children. Don't add them by default.

Q: How do you improve the performance of a React application?
A: Measure first with the React DevTools Profiler, because most apps don't need much. Then reduce unnecessary re-renders: keep state local, and use React.memo, useMemo and useCallback where the Profiler shows a real cost. Split code with React.lazy.
