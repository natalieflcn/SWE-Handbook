# Set: Effects and Data Fetching
Description: Component lifecycle, useEffect and its dependency array, cleanup, StrictMode, fetching with loading and error states, race conditions, and when you don't need an effect.

Q: What are the phases of a component's lifecycle?
A: Mount, update and unmount. On mount the component is created and renders for the first time. It re-renders when its state, props or context change. On unmount React removes it from the DOM, and effect cleanups run, which is where you remove listeners and clear timers.

Q: How do useEffect and class lifecycle methods relate?
A: Roughly, useEffect(fn, []) is componentDidMount, an effect with dependencies is like componentDidUpdate, and its cleanup is like componentWillUnmount. It's only an approximation: an effect is better seen as synchronizing the component with something outside React whenever its dependencies change.

Q: What is a side effect in React, and where can you create one?
A: A side effect is anything a component does outside of rendering: fetching data, timers, subscribing to events, writing to localStorage. Side effects can't run during render. Put them in event handlers when a user action causes them, or in useEffect when they must stay in sync while the component is on screen.

Q: What does useEffect do, and when does it run?
A: useEffect runs a function after React has rendered and updated the DOM, so you can synchronize with something external like an API or a subscription. It takes the function and an optional dependency array. It runs after the first render, and again after renders where a dependency changed.

Q: What's the difference between no dependency array, an empty one, and one with values?
A: With no array, the effect runs after every render, which is rarely what you want. With an empty array, it runs once after mount, and cleanup runs on unmount. With values like [id], it runs on mount and whenever one of them changes.

Q: What goes in the dependency array, and what is a stale closure?
A: Every reactive value the effect reads: props, state and variables or functions defined in the component. If you leave one out, the effect keeps using an old value from the render where it was created, called a stale closure. The exhaustive-deps lint rule catches this, so add the dependency rather than silencing the rule.

Q: What is the cleanup function in useEffect, and when does it run?
A: An effect can return a function that undoes what it did, like clearing an interval or removing an event listener. React runs it before the effect runs again and when the component unmounts. Without cleanup, listeners and timers leak and pile up.

Q: How would you write an effect that runs a timer?
A: Start the interval inside the effect and return a function that clears it: useEffect(() => { const id = setInterval(() => setSeconds(s => s - 1), 1000); return () => clearInterval(id); }, []). The functional setter avoids depending on the current value. Without the cleanup, the interval keeps running after unmount.

Q: Why do effects run twice in development?
A: In StrictMode, React mounts, unmounts and remounts each component once in development to check that effects clean up properly. If a fetch or subscription misbehaves when run twice, the effect is missing cleanup. It doesn't happen in production.

Q: Why can't you pass an async function to useEffect, and how do you fetch data?
A: The effect callback must return nothing or a cleanup function, and an async function always returns a promise. So define an async function inside the effect and call it: useEffect(() => { async function load() { ... } load(); }, [id]). Inside, await the fetch and store the data.

Q: How do you handle loading and error states when fetching?
A: Track them in state. Set loading to true before the request, store the data on success or an error message on failure, and set loading to false in finally. Render a spinner, an error message or the data. Remember fetch only rejects on network failures, so check res.ok yourself.

Q: What are the common ways to fetch data in a React app?
A: Three common ways. First, useEffect plus state: simple, but you handle loading, errors and caching yourself. Second, a data library such as TanStack Query or SWR, with caching, retries and loading states built in. Third, framework data loading, like Next.js server components or React Router loaders.

Q: What is a race condition in data fetching, and how do you prevent it?
A: If the dependency changes quickly, like a search term, several requests are in flight and an older one can finish last and overwrite newer results. Prevent it in the cleanup: set an ignore flag, or call abort() on an AbortController passed to fetch.

Q: How do you handle the AbortError when you cancel a fetch?
A: Aborting makes the fetch promise reject with an error named AbortError. That isn't a real failure, so ignore it in the catch block: if (err.name !== 'AbortError') setError(err.message).

Q: What's the difference between useEffect and useLayoutEffect?
A: useLayoutEffect runs synchronously after the DOM updates but before the browser paints, while useEffect runs after the paint. Use useLayoutEffect only when you must measure or adjust the layout before the user sees it, like positioning a tooltip. Default to useEffect.

Q: When don't you need an effect?
A: Not for data you can calculate during render, like filtering a list. Storing it in state from an effect causes an extra render. Not for reacting to a user action either, which belongs in an event handler. Effects are for synchronizing with external systems.

Q: Why does an effect run in an infinite loop, and how do you debug it?
A: Usually the effect sets state that's in its own dependencies, there's no dependency array, or a dependency is a new object or function created every render. Log inside the effect to see which dependency changes. Fix it by moving constants outside the component, depending on primitive values, or using useMemo or useCallback.

Q: Where should constants and API keys go in a React app?
A: Constants like a base URL or an option list go outside the component so they aren't recreated each render. Secret keys must never go in front-end code, because anything bundled into the client is visible to users. Call the API from a server that holds the secret.

Q: Why use a library like TanStack Query instead of fetching in useEffect?
A: Fetching in useEffect leaves you to write loading and error state, race condition handling, caching and retries by hand. TanStack Query and SWR do all of that, and share and cache server data across components. For simple cases useEffect is fine.
