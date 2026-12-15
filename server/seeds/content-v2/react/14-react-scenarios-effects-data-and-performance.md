# Set: React Scenarios: Effects, Data Fetching and Performance
Description: Interview scenarios on fetching in effects, fetch errors, cancelling requests, debouncing, optimistic updates, loading states, unnecessary re-renders and production API failures.

Q: How would you fetch a list of posts when a component first mounts?
A: Use an effect with an empty dependency array and an async function inside it: useEffect(() => { async function load() { try { const res = await fetch('/api/posts'); if (!res.ok) throw new Error(res.status); setPosts(await res.json()); } catch (err) { setError(err); } } load(); }, []). Add an ignore flag set in the cleanup if a late response could overwrite newer data.

Q: A fetch call returns a 404 response, but the catch block doesn't run. How would you fix it?
A: This is expected: fetch only rejects on network failures, so HTTP errors like 404 and 500 resolve normally. Check the status yourself and throw: if (!res.ok) throw new Error(`HTTP ${res.status}`). Then the catch block runs.

Q: How would you implement loading, error, empty and success states for a user list?
A: Handle each state explicitly, in order: if (loading) return <Skeleton />; if (error) return <ErrorMessage />; if (users.length === 0) return <p>No users yet.</p>; return <ul>...</ul>. Check error before empty, so a failed request isn't shown as no users.

Q: When would you use a loading skeleton instead of a spinner?
A: Use a skeleton for content-heavy pages and lists where you know the final layout. It makes the wait feel shorter and reduces layout shift. Use a spinner for short, unpredictable waits or button actions.

Q: A profile should reload whenever userId changes, but if the user switches quickly the slower first response overwrites the second. How would you fix it?
A: This is a race condition: responses can arrive out of order, and the old one sets state last. Put userId in the dependency array and cancel the previous request in the cleanup: const controller = new AbortController(); fetch(url, { signal: controller.signal }) ... return () => controller.abort(); An ignore flag works too.

Q: A component unmounts before its fetch finishes. How would you prevent the obsolete request from affecting the UI?
A: Cancel it in the effect's cleanup, which runs on unmount. Create an AbortController in the effect, pass its signal to fetch, call controller.abort() in the cleanup, and ignore the AbortError in catch. A simpler option is an ignore flag.

Q: A component adds a window resize listener in useEffect. What must its cleanup do?
A: It must call removeEventListener with the same function and event name, otherwise the listener stays after unmount. Define the handler inside the effect so both calls use it: function onResize() {...} window.addEventListener('resize', onResize); return () => window.removeEventListener('resize', onResize);

Q: How would you avoid sending an API request on every keystroke in a search field?
A: Debounce the input: wait until the user stops typing for around 300ms, then fetch. Use a useDebounce hook that sets a timer in an effect and clears it in the cleanup, and run the fetch on the debounced value. Also ignore older requests so a slow one can't overwrite a newer one.

Q: How would you implement an optimistic toggle, such as a like button, that may fail on the server?
A: Update the UI immediately, send the request, and roll back if it fails: const prev = liked; setLiked(!prev); try { await api.toggleLike(id); } catch { setLiked(prev); }. The UI feels instant, but you must handle failures and double clicks. React 19 has useOptimistic for this.

Q: A child component re-renders whenever an unrelated parent counter changes. How would you investigate and fix it?
A: This is the default behavior: when a parent re-renders, all its children re-render. Confirm with the React DevTools Profiler. Then move the counter state into its own small component, or wrap the child in React.memo if its props are stable.

Q: How would you investigate a React component that re-renders too frequently?
A: Use the React DevTools Profiler to see what rendered and why. Common causes are state placed too high, new object or function props every render, and a context value that changes often. Fix it by moving state down, splitting components, or adding React.memo where the Profiler shows a real cost.

Q: Your API call works locally but fails in production. What do you check first?
A: Start with what the browser actually did. Check the Network tab for the real request URL and status. Check the API base URL: is it still localhost, or is the environment variable missing in production? In Vite, variables need the VITE_ prefix and are set at build time. Then check CORS and the server logs.
